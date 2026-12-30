import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {flushSync} from 'react-dom';
import {CONTENT_BY_LOCALE, type LocalizedContent} from '../data/agencyData';
import {MULTIPAGE_CONTENT, type MultipageContent} from '../data/pagesData';
import {
  buildStructuredData,
  CANONICAL_DOMAIN_PLACEHOLDER,
  type CategoryKey,
  getContactUrl,
  getRoutePath,
  GLOBAL_BRAND_META,
  type Locale,
  NOT_FOUND_META,
  NOT_FOUND_PATHS,
  resolveRouteFromPath,
  ROUTE_PATHS,
  ROUTE_SEO_MANIFEST,
  type RouteId,
  SERVICE_QUERY_PARAM,
} from '../data/routes';

export type TransitionMode = 'route' | 'locale' | 'reduced';

export interface NavigateOptions {
  replace?: boolean;
  preserveScroll?: boolean;
  transitionMode?: 'route' | 'locale';
}

interface LocationState {
  routeId: RouteId | 'notFound';
  locale: Locale;
  search: string;
}

interface LanguageContextValue {
  locale: Locale;
  routeId: RouteId;
  isNotFound: boolean;
  search: string;
  content: LocalizedContent;
  pages: MultipageContent;
  setLocale: (next: Locale) => void;
  navigate: (to: string, options?: NavigateOptions) => void;
  getPath: (routeId: RouteId, targetLocale?: Locale) => string;
  getContactPath: (scope?: CategoryKey, targetLocale?: Locale) => string;
  getEquivalentLocalePath: (targetLocale: Locale) => string;
  navigateToContact: (scope?: CategoryKey) => void;
  registerBeforeSwap: (callback: (targetScrollY: number | null) => void) => () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attrs).forEach(([key, value]) => {
    element?.setAttribute(key, value);
  });
}

function upsertLink(selector: string, attrs: Record<string, string>) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('link');
    document.head.appendChild(element);
  }
  Object.entries(attrs).forEach(([key, value]) => {
    element?.setAttribute(key, value);
  });
}

function translateSearchParam(search: string, fromLocale: Locale, toLocale: Locale): string {
  if (!search) return '';
  const params = new URLSearchParams(search);
  const fromKey = SERVICE_QUERY_PARAM[fromLocale];
  const toKey = SERVICE_QUERY_PARAM[toLocale];
  if (fromKey !== toKey && params.has(fromKey)) {
    const val = params.get(fromKey);
    params.delete(fromKey);
    if (val) params.set(toKey, val);
  }
  const next = params.toString();
  return next ? `?${next}` : '';
}

function readLocationState(): LocationState {
  if (typeof window === 'undefined') {
    return {routeId: 'home', locale: 'es-ES', search: ''};
  }
  const resolved = resolveRouteFromPath(window.location.pathname);
  return {
    ...resolved,
    search: window.location.search,
  };
}

function makeScrollKey(): string {
  return `s_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function readCurrentScrollKey(): string | null {
  if (typeof window === 'undefined') return null;
  const st = window.history.state as {__scrollKey?: string} | null;
  return st && typeof st.__scrollKey === 'string' ? st.__scrollKey : null;
}

function instantScrollTo(top: number) {
  if (typeof window === 'undefined') return;
  const target = Math.max(0, Math.round(top));
  // Clear any active scroll lock (e.g., mobile menu drawer) before jumping so mobile Safari/Chrome
  // apply the scroll reset immediately before the destination renders.
  const hadScrollLock = document.body.style.overflow === 'hidden';
  if (hadScrollLock) {
    document.body.style.overflow = '';
  }
  const htmlEl = document.documentElement;
  if (
    !hadScrollLock &&
    Math.abs(window.scrollY - target) <= 0.5 &&
    Math.abs(htmlEl.scrollTop - target) <= 0.5
  ) {
    return;
  }
  const prevInlineScrollBehavior = htmlEl.style.scrollBehavior;
  htmlEl.style.scrollBehavior = 'auto';
  try {
    window.scrollTo({top: target, left: 0, behavior: 'instant' as ScrollBehavior});
  } catch {
    window.scrollTo(0, target);
  }
  htmlEl.scrollTop = target;
  document.body.scrollTop = target;
  // Force layout read so the scroll offset settles before the next painted frame
  void htmlEl.scrollTop;
  htmlEl.style.scrollBehavior = prevInlineScrollBehavior;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function LanguageProvider({children}: {children: ReactNode}) {
  const [locState, setLocState] = useState<LocationState>(readLocationState);

  const locStateRef = useRef<LocationState>(locState);
  useEffect(() => {
    locStateRef.current = locState;
  }, [locState]);

  const scrollPositionsRef = useRef<Map<string, number>>(new Map());
  const currentScrollKeyRef = useRef<string>('initial');
  const beforeSwapListenersRef = useRef<Set<(targetScrollY: number | null) => void>>(new Set());

  const registerBeforeSwap = useCallback((callback: (targetScrollY: number | null) => void) => {
    beforeSwapListenersRef.current.add(callback);
    return () => {
      beforeSwapListenersRef.current.delete(callback);
    };
  }, []);

  // Configure manual history scroll restoration and track current entry scrollY
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prevRestoration = window.history.scrollRestoration;
    try {
      window.history.scrollRestoration = 'manual';
    } catch {
      // Ignore if restricted
    }

    let key = readCurrentScrollKey();
    if (!key) {
      key = makeScrollKey();
      const existing =
        window.history.state && typeof window.history.state === 'object'
          ? window.history.state
          : {};
      window.history.replaceState({...existing, __scrollKey: key}, '');
    }
    currentScrollKeyRef.current = key;
    scrollPositionsRef.current.set(key, window.scrollY);

    // Lightweight throttled scroll tracking (avoids per-frame callback churn during wheel/trackpad scroll)
    let scrollTimer: number | null = null;
    const recordScroll = () => {
      const activeKey = currentScrollKeyRef.current;
      if (activeKey) {
        scrollPositionsRef.current.set(activeKey, window.scrollY);
      }
    };
    const onScroll = () => {
      if (scrollTimer !== null) return;
      scrollTimer = window.setTimeout(() => {
        scrollTimer = null;
        recordScroll();
      }, 150);
    };

    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('pagehide', recordScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pagehide', recordScroll);
      if (scrollTimer !== null) window.clearTimeout(scrollTimer);
      try {
        window.history.scrollRestoration = prevRestoration;
      } catch {
        // Ignore
      }
    };
  }, []);

  const runTransition = useCallback(
    (params: {
      nextState: LocationState;
      targetScrollY: number | null;
      hash: string;
      historyAction?: {type: 'push' | 'replace'; url: string};
    }) => {
      const {nextState, targetScrollY, hash, historyAction} = params;

      // Capture outgoing scroll position before mutating history or scroll
      const outgoingScrollY = window.scrollY;

      const commitHistory = () => {
        if (!historyAction) return;
        const outKey = currentScrollKeyRef.current;
        if (outKey) {
          scrollPositionsRef.current.set(outKey, outgoingScrollY);
        }
        const nextKey = makeScrollKey();
        if (historyAction.type === 'replace') {
          window.history.replaceState({__scrollKey: nextKey}, '', historyAction.url);
        } else {
          window.history.pushState({__scrollKey: nextKey}, '', historyAction.url);
        }
        currentScrollKeyRef.current = nextKey;
        scrollPositionsRef.current.set(nextKey, targetScrollY ?? outgoingScrollY);
      };

      const applyScroll = () => {
        if (hash) {
          const targetId = hash.slice(1);
          const el = document.getElementById(targetId);
          if (el) {
            const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 88);
            instantScrollTo(top);
            return;
          }
        }
        if (targetScrollY !== null) {
          instantScrollTo(targetScrollY);
        }
      };

      const commitDomSwap = () => {
        // 1. Always release any active scroll lock FIRST (mobile drawer / modal) before jumping scroll
        if (document.body.style.overflow === 'hidden') {
          document.body.style.overflow = '';
        }

        // 2. Commit history immediately
        commitHistory();

        // 3. When navigating to a known scroll position (usually 0 or saved popstate scrollY),
        //    reset scroll BEFORE React mounts the destination page so Reveal useLayoutEffect,
        //    Navbar scrolled state, and progress bar all measure against the TRUE final scrollY!
        if (!hash && targetScrollY !== null) {
          instantScrollTo(targetScrollY);
        }

        // 4. Close overlays/drawers synchronously and render destination route
        flushSync(() => {
          beforeSwapListenersRef.current.forEach((listener) => {
            try {
              listener(hash ? null : targetScrollY);
            } catch {
              // Keep navigation resilient
            }
          });
          setLocState(nextState);
        });

        // 5. Re-apply scroll (essential for #hash targets that only exist after render, and safe clamp for mobile)
        applyScroll();
      };

      // Navigate immediately on click for BOTH desktop and mobile:
      // zero entrance or exit animation, zero delay, zero overlay, zero loading effect.
      commitDomSwap();
    },
    [],
  );

  const navigate = useCallback(
    (to: string, options?: NavigateOptions) => {
      if (typeof window === 'undefined') return;
      const url = new URL(to, window.location.origin);
      const resolved = resolveRouteFromPath(url.pathname);
      const targetUrl = `${url.pathname}${url.search}${url.hash}`;
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

      if (currentUrl === targetUrl) {
        return;
      }

      const prevState = locStateRef.current;
      const isSamePageHash =
        url.pathname === window.location.pathname &&
        url.search === window.location.search &&
        Boolean(url.hash);

      // Same-page #section anchor: smooth scroll directly without firing a page transition
      if (isSamePageHash) {
        if (options?.replace) {
          window.history.replaceState(window.history.state, '', targetUrl);
        } else {
          window.history.pushState(window.history.state, '', targetUrl);
        }
        const el = document.getElementById(url.hash.slice(1));
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'start',
          });
        }
        return;
      }

      // Preserve scroll position on ES <-> EN switch for the exact same logical route
      const isEquivalentLocaleSwitch =
        options?.transitionMode === 'locale' ||
        (resolved.routeId === prevState.routeId && resolved.locale !== prevState.locale);

      const shouldPreserveScroll = options?.preserveScroll ?? isEquivalentLocaleSwitch;

      runTransition({
        nextState: {
          routeId: resolved.routeId,
          locale: resolved.locale,
          search: url.search,
        },
        targetScrollY: shouldPreserveScroll ? null : 0,
        hash: url.hash,
        historyAction: {
          type: options?.replace ? 'replace' : 'push',
          url: targetUrl,
        },
      });
    },
    [runTransition],
  );

  const getEquivalentLocalePath = useCallback(
    (targetLocale: Locale) => {
      if (locState.routeId === 'notFound') {
        return NOT_FOUND_PATHS[targetLocale];
      }
      const basePath = getRoutePath(locState.routeId, targetLocale);
      const translatedSearch = translateSearchParam(
        locState.search,
        locState.locale,
        targetLocale,
      );
      return `${basePath}${translatedSearch}${
        typeof window !== 'undefined' ? window.location.hash : ''
      }`;
    },
    [locState],
  );

  const setLocale = useCallback(
    (next: Locale) => {
      navigate(getEquivalentLocalePath(next), {
        transitionMode: 'locale',
        preserveScroll: true,
      });
    },
    [navigate, getEquivalentLocalePath],
  );

  const getPath = useCallback(
    (routeId: RouteId, targetLocale?: Locale) => getRoutePath(routeId, targetLocale ?? locState.locale),
    [locState.locale],
  );

  const getContactPath = useCallback(
    (scope?: CategoryKey, targetLocale?: Locale) =>
      getContactUrl(targetLocale ?? locState.locale, scope),
    [locState.locale],
  );

  const navigateToContact = useCallback(
    (scope?: CategoryKey) => {
      navigate(getContactUrl(locState.locale, scope));
    },
    [navigate, locState.locale],
  );

  // Browser Back / Forward with invisible saved-scroll restoration
  useEffect(() => {
    const onPopState = () => {
      const next = readLocationState();

      let key = readCurrentScrollKey();
      if (!key) {
        key = makeScrollKey();
        const existing =
          window.history.state && typeof window.history.state === 'object'
            ? window.history.state
            : {};
        window.history.replaceState({...existing, __scrollKey: key}, '');
      }
      currentScrollKeyRef.current = key;
      const savedScrollY = scrollPositionsRef.current.get(key) ?? 0;

      runTransition({
        nextState: next,
        targetScrollY: savedScrollY,
        hash: '',
      });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [runTransition]);

  // Honor initial #section-id anchors on direct page load or refresh
  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return;
    const targetId = window.location.hash.slice(1);
    const rafId = window.requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const effectiveRouteId: RouteId = locState.routeId === 'notFound' ? 'home' : locState.routeId;
  const isNotFound = locState.routeId === 'notFound';
  const locale = locState.locale;
  const content = CONTENT_BY_LOCALE[locale];
  const pages = MULTIPAGE_CONTENT[locale];

  // Synchronize HTML lang, SEO titles, meta descriptions, OG/Twitter tags, canonical, hreflang, and Schema.org @graph per route
  useEffect(() => {
    const brandMeta = GLOBAL_BRAND_META[locale];
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : CANONICAL_DOMAIN_PLACEHOLDER;

    if (isNotFound) {
      const nf = NOT_FOUND_META[locale];
      const esUrl = `${origin}${NOT_FOUND_PATHS['es-ES']}`;
      const enUrl = `${origin}${NOT_FOUND_PATHS.en}`;
      const currentUrl = locale === 'en' ? enUrl : esUrl;

      document.documentElement.lang = locale;
      document.title = nf.title;

      upsertMeta('meta[name="description"]', {
        name: 'description',
        content: nf.description,
      });
      upsertMeta('meta[name="author"]', {
        name: 'author',
        content: brandMeta.name,
      });
      upsertMeta('meta[name="robots"]', {
        name: 'robots',
        content: 'noindex, follow',
      });
      upsertMeta('meta[property="og:site_name"]', {
        property: 'og:site_name',
        content: brandMeta.name,
      });
      upsertMeta('meta[property="og:title"]', {
        property: 'og:title',
        content: nf.title,
      });
      upsertMeta('meta[property="og:description"]', {
        property: 'og:description',
        content: nf.description,
      });
      upsertMeta('meta[property="og:locale"]', {
        property: 'og:locale',
        content: brandMeta.ogLocale,
      });
      upsertMeta('meta[property="og:locale:alternate"]', {
        property: 'og:locale:alternate',
        content: brandMeta.ogLocaleAlternate,
      });
      upsertMeta('meta[property="og:url"]', {
        property: 'og:url',
        content: currentUrl,
      });
      upsertMeta('meta[name="twitter:title"]', {
        name: 'twitter:title',
        content: nf.title,
      });
      upsertMeta('meta[name="twitter:description"]', {
        name: 'twitter:description',
        content: nf.description,
      });

      document.head.querySelector('link[rel="canonical"]')?.remove();
      upsertLink('link[rel="alternate"][hreflang="es-ES"]', {
        rel: 'alternate',
        hreflang: 'es-ES',
        href: esUrl,
      });
      upsertLink('link[rel="alternate"][hreflang="en"]', {
        rel: 'alternate',
        hreflang: 'en',
        href: enUrl,
      });
      upsertLink('link[rel="alternate"][hreflang="x-default"]', {
        rel: 'alternate',
        hreflang: 'x-default',
        href: esUrl,
      });
      document.getElementById('structured-data-ld')?.remove();
      return;
    }

    const seoEntry = ROUTE_SEO_MANIFEST[effectiveRouteId][locale];
    const esUrl = `${origin}${ROUTE_PATHS[effectiveRouteId]['es-ES']}`;
    const enUrl = `${origin}${ROUTE_PATHS[effectiveRouteId].en}`;
    const currentUrl = locale === 'en' ? enUrl : esUrl;

    document.documentElement.lang = locale;
    document.title = seoEntry.title;

    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: seoEntry.description,
    });
    upsertMeta('meta[name="author"]', {
      name: 'author',
      content: brandMeta.name,
    });
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: seoEntry.noIndexDraft
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    });
    upsertMeta('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: brandMeta.name,
    });
    upsertMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: seoEntry.title,
    });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: seoEntry.description,
    });
    upsertMeta('meta[property="og:locale"]', {
      property: 'og:locale',
      content: brandMeta.ogLocale,
    });
    upsertMeta('meta[property="og:locale:alternate"]', {
      property: 'og:locale:alternate',
      content: brandMeta.ogLocaleAlternate,
    });
    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: currentUrl,
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: seoEntry.title,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: seoEntry.description,
    });

    upsertLink('link[rel="canonical"]', {
      rel: 'canonical',
      href: currentUrl,
    });
    upsertLink('link[rel="alternate"][hreflang="es-ES"]', {
      rel: 'alternate',
      hreflang: 'es-ES',
      href: esUrl,
    });
    upsertLink('link[rel="alternate"][hreflang="en"]', {
      rel: 'alternate',
      hreflang: 'en',
      href: enUrl,
    });
    upsertLink('link[rel="alternate"][hreflang="x-default"]', {
      rel: 'alternate',
      hreflang: 'x-default',
      href: esUrl,
    });

    const structuredData = buildStructuredData(effectiveRouteId, locale, origin);
    let ldScript = document.getElementById('structured-data-ld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'structured-data-ld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(structuredData);
  }, [effectiveRouteId, isNotFound, locale]);

  const value = useMemo(
    () => ({
      locale,
      routeId: effectiveRouteId,
      isNotFound,
      search: locState.search,
      content,
      pages,
      setLocale,
      navigate,
      getPath,
      getContactPath,
      getEquivalentLocalePath,
      navigateToContact,
      registerBeforeSwap,
    }),
    [
      locale,
      effectiveRouteId,
      isNotFound,
      locState.search,
      content,
      pages,
      setLocale,
      navigate,
      getPath,
      getContactPath,
      getEquivalentLocalePath,
      navigateToContact,
      registerBeforeSwap,
    ],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
