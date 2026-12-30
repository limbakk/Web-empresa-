import {ChevronDown, Menu, Sparkles, X} from 'lucide-react';
import {
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {ASSISTANT_UI_COPY} from '../data/assistantData';
import {PRICING_CONTENT} from '../data/pricingData';
import {type RouteId} from '../data/routes';
import {AppLink} from './AppLink';
import {LanguageSwitch} from './LanguageSwitch';
import {ThemeSelector} from './ThemeSelector';
import {WhatsAppAction} from './WhatsAppAction';

const SERVICE_ROUTES: RouteId[] = [
  'services',
  'serviceWebsites',
  'serviceApplications',
  'serviceMaintenance',
  'serviceSeo',
  'serviceSocial',
  'serviceMedia',
  'serviceMerchandising',
  'serviceAi',
];

interface NavbarProps {
  onOpenAssistant?: () => void;
}

export function Navbar({onOpenAssistant}: NavbarProps = {}) {
  const {locale, content, pages, routeId, isNotFound, getPath, registerBeforeSwap} = useLanguage();
  const assistantCopy = ASSISTANT_UI_COPY[locale];
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileDialogRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const closingViaNavRef = useRef<boolean>(false);
  const lastScrollYRef = useRef<number>(0);
  const scrollAnchorYRef = useRef<number>(0);
  const lastScrollDirRef = useRef<'up' | 'down' | null>(null);
  const mobileOpenRef = useRef<boolean>(mobileOpen);
  const desktopDropdownOpenRef = useRef<boolean>(desktopDropdownOpen);
  mobileOpenRef.current = mobileOpen;
  desktopDropdownOpenRef.current = desktopDropdownOpen;

  const isServicesActive = !isNotFound && SERVICE_ROUTES.includes(routeId);
  const isCurrentRoute = (id: RouteId) => !isNotFound && routeId === id;

  useEffect(() => {
    let rafId = 0;
    const initialY = Math.max(0, window.scrollY);
    lastScrollYRef.current = initialY;
    scrollAnchorYRef.current = initialY;
    lastScrollDirRef.current = null;

    const updateScrollUi = () => {
      rafId = 0;
      const y = Math.max(0, window.scrollY);
      setScrolled((prev) => {
        const next = y > 24;
        return prev === next ? prev : next;
      });
      if (progressBarRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      // Desktop (>=1024px, where the inline nav bar is shown): keep header permanently visible while scrolling
      if (window.innerWidth >= 1024) {
        lastScrollYRef.current = y;
        scrollAnchorYRef.current = y;
        lastScrollDirRef.current = null;
        setHeaderHidden(false);
        return;
      }

      // Always keep mobile header visible at the top, when menus are open, or on keyboard focus inside header
      let focusVisibleInsideHeader = false;
      if (headerRef.current) {
        try {
          focusVisibleInsideHeader = Boolean(headerRef.current.querySelector(':focus-visible'));
        } catch {
          focusVisibleInsideHeader = false;
        }
      }
      if (
        mobileOpenRef.current ||
        desktopDropdownOpenRef.current ||
        focusVisibleInsideHeader ||
        y <= 72
      ) {
        lastScrollYRef.current = y;
        scrollAnchorYRef.current = y;
        lastScrollDirRef.current = null;
        setHeaderHidden(false);
        return;
      }

      const delta = y - lastScrollYRef.current;
      // Ignore tiny sub-pixel scroll jitter to prevent accidental flickering
      if (Math.abs(delta) < 1) {
        return;
      }

      const dir: 'up' | 'down' = delta > 0 ? 'down' : 'up';
      if (lastScrollDirRef.current !== dir) {
        lastScrollDirRef.current = dir;
        scrollAnchorYRef.current = lastScrollYRef.current;
      }
      lastScrollYRef.current = y;

      if (dir === 'down' && y > 96 && y - scrollAnchorYRef.current >= 12) {
        setHeaderHidden(true);
      } else if (dir === 'up' && scrollAnchorYRef.current - y >= 8) {
        setHeaderHidden(false);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScrollUi);
    };
    updateScrollUi();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [routeId]);

  // Keep header visible whenever a navigation menu opens without re-binding scroll listeners
  useEffect(() => {
    if (mobileOpen || desktopDropdownOpen) {
      setHeaderHidden(false);
    }
  }, [mobileOpen, desktopDropdownOpen]);

  // Close menus synchronously and ensure header is cleanly visible upon navigation
  useEffect(() => {
    return registerBeforeSwap((targetScrollY) => {
      closingViaNavRef.current = true;
      document.body.style.overflow = '';
      setDesktopDropdownOpen(false);
      setMobileOpen(false);
      setHeaderHidden(false);
      const nextY = Math.max(0, targetScrollY ?? 0);
      lastScrollYRef.current = nextY;
      scrollAnchorYRef.current = nextY;
      lastScrollDirRef.current = null;
      if (targetScrollY === 0) {
        setScrolled(false);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = 'scaleX(0)';
        }
      }
    });
  }, [registerBeforeSwap]);

  // Auto-expand Services accordion when opening mobile menu on a service route
  useEffect(() => {
    if (mobileOpen && isServicesActive) {
      setMobileServicesOpen(true);
    }
  }, [mobileOpen, isServicesActive]);

  // Outside click and Escape handling for desktop Services dropdown
  useEffect(() => {
    if (!desktopDropdownOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDesktopDropdownOpen(false);
      }
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setDesktopDropdownOpen(false);
        dropdownTriggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [desktopDropdownOpen]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  // Focus trap + Escape + scroll lock for mobile navigation dialog
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const getFocusableInMenu = () => {
      const items: HTMLElement[] = [];
      if (menuButtonRef.current) {
        items.push(menuButtonRef.current);
      }
      if (mobileDialogRef.current) {
        const dialogFocusables = Array.from(
          mobileDialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        items.push(...dialogFocusables);
      }
      return items;
    };

    const rafId = window.requestAnimationFrame(() => {
      const firstControl = mobileDialogRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      firstControl?.focus({preventScroll: true});
    });

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const items = getFocusableInMenu();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey) {
        if (!active || active === first || !items.includes(active as HTMLElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !items.includes(active as HTMLElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = closingViaNavRef.current ? '' : previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (closingViaNavRef.current) {
        closingViaNavRef.current = false;
      } else {
        menuButtonRef.current?.focus({preventScroll: true});
      }
    };
  }, [mobileOpen]);

  // Mouse-only hover preview so touch laptops/tablets never double-toggle with click
  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setDesktopDropdownOpen(true);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    closeTimeoutRef.current = window.setTimeout(() => {
      setDesktopDropdownOpen(false);
    }, 150);
  };

  const handleDropdownBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextFocused = event.relatedTarget as Node | null;
    if (nextFocused && event.currentTarget.contains(nextFocused)) return;
    setDesktopDropdownOpen(false);
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setDesktopDropdownOpen(true);
      window.requestAnimationFrame(() => {
        const firstLink = dropdownRef.current?.querySelector<HTMLAnchorElement>(
          '[data-dropdown-menu] a[href]',
        );
        firstLink?.focus();
      });
    }
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const links = Array.from(
      event.currentTarget.querySelectorAll<HTMLAnchorElement>('a[href]'),
    );
    const activeIndex = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      links[(activeIndex + 1) % links.length]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      links[(activeIndex - 1 + links.length) % links.length]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      links[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      links[links.length - 1]?.focus();
    }
  };

  const primaryLinks: {routeId: RouteId; label: string}[] = [
    {routeId: 'pricing', label: PRICING_CONTENT[locale].navLabel},
    {routeId: 'projects', label: pages.nav.projects},
    {routeId: 'process', label: pages.nav.process},
    {routeId: 'about', label: pages.nav.about},
  ];

  const handleMobileNavClick = (targetHref: string) => {
    if (typeof window !== 'undefined') {
      const targetUrl = new URL(targetHref, window.location.origin);
      const isSameLocation =
        targetUrl.pathname === window.location.pathname &&
        targetUrl.search === window.location.search;
      if (isSameLocation) {
        setMobileOpen(false);
      }
      return;
    }
    setMobileOpen(false);
  };

  return (
    <>
      <header
        ref={headerRef}
        data-header-hidden={headerHidden ? 'true' : 'false'}
        data-scrolled={scrolled || mobileOpen || desktopDropdownOpen ? 'true' : 'false'}
        onFocusCapture={(event) => {
          try {
            if (event.target instanceof Element && event.target.matches(':focus-visible')) {
              setHeaderHidden(false);
            }
          } catch {
            // Ignore selector errors on older engines
          }
        }}
        className={`site-header-stable fixed top-0 left-0 right-0 z-40 transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          headerHidden ? '-translate-y-full pointer-events-none' : 'translate-y-0'
        } lg:translate-y-0 lg:pointer-events-auto ${
          scrolled || mobileOpen || desktopDropdownOpen
            ? 'bg-canvas/94 backdrop-blur-sm border-b hairline'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="scroll-progress-bar pointer-events-none absolute inset-x-0 bottom-[-1px] h-px origin-left bg-gradient-to-r from-accent via-accent-secondary to-accent opacity-80"
          style={{transform: 'scaleX(0)'}}
        />
        <div className="mx-auto flex h-16 md:h-20 max-w-[1380px] items-center justify-between gap-4 lg:gap-8 px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          {/* Zone 1: Single text element wordmark */}
          <AppLink
            href={getPath('home')}
            aria-current={isCurrentRoute('home') ? 'page' : undefined}
            className="max-w-[230px] sm:max-w-none truncate font-display text-[15px] sm:text-base md:text-lg font-semibold tracking-[-0.02em] text-ink whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            {content.brand.name}
          </AppLink>

          {/* Zone 2: Concise single-line corporate navigation items */}
          <nav
            aria-label={content.a11y.primaryNav}
            className="hidden lg:flex items-center gap-5 xl:gap-8 text-sm font-medium text-ink-muted"
          >
            <div
              ref={dropdownRef}
              className="relative"
              onPointerEnter={handlePointerEnter}
              onPointerLeave={handlePointerLeave}
              onBlur={handleDropdownBlur}
            >
              <button
                ref={dropdownTriggerRef}
                type="button"
                aria-expanded={desktopDropdownOpen}
                aria-controls="services-dropdown-menu"
                onClick={() => setDesktopDropdownOpen((prev) => !prev)}
                onKeyDown={handleTriggerKeyDown}
                className={`group relative inline-flex items-center gap-1.5 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-ink ${
                  isServicesActive ? 'text-ink' : ''
                }`}
              >
                <span>{pages.nav.servicesTrigger}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    desktopDropdownOpen ? 'rotate-180 text-accent' : ''
                  }`}
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-0 bottom-0 h-px w-full origin-left bg-ink/75 transition-transform duration-200 ease-out ${
                    isServicesActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>

              {desktopDropdownOpen && (
                <div
                  id="services-dropdown-menu"
                  data-dropdown-menu=""
                  onKeyDown={handleMenuKeyDown}
                  className="absolute left-0 top-full pt-2 w-[360px]"
                >
                  <div className="max-h-[calc(100vh-6rem)] overflow-y-auto rounded-sm border hairline-strong bg-surface/98 p-2 shadow-2xl backdrop-blur-md">
                    <AppLink
                      href={getPath('services')}
                      onClick={() => setDesktopDropdownOpen(false)}
                      aria-current={isCurrentRoute('services') ? 'page' : undefined}
                      className={`block rounded-sm border-b hairline px-3.5 py-3 transition-colors hover:bg-ink/[0.05] ${
                        isCurrentRoute('services') ? 'bg-accent/10' : ''
                      }`}
                    >
                      <span className="block font-display text-sm font-semibold text-ink">
                        {pages.nav.servicesOverviewLabel}
                      </span>
                      <span className="mt-0.5 block text-xs leading-[1.45] text-ink-quiet">
                        {pages.nav.servicesOverviewDesc}
                      </span>
                    </AppLink>

                    <div className="mt-1 space-y-0.5">
                      {pages.nav.serviceItems.map((item) => {
                        const isCurrent = isCurrentRoute(item.routeId);
                        return (
                          <AppLink
                            key={item.routeId}
                            href={getPath(item.routeId)}
                            onClick={() => setDesktopDropdownOpen(false)}
                            aria-current={isCurrent ? 'page' : undefined}
                            className={`block rounded-sm px-3.5 py-2.5 transition-colors hover:bg-ink/[0.05] ${
                              isCurrent ? 'bg-accent/10' : ''
                            }`}
                          >
                            <span
                              className={`block text-[13.5px] font-medium ${
                                isCurrent ? 'text-accent' : 'text-ink'
                              }`}
                            >
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-xs leading-[1.45] text-ink-quiet">
                              {item.desc}
                            </span>
                          </AppLink>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {primaryLinks.map((link) => {
              const isCurrent = isCurrentRoute(link.routeId);
              return (
                <AppLink
                  key={link.routeId}
                  href={getPath(link.routeId)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-ink ${
                    isCurrent ? 'text-ink' : ''
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 bottom-0 h-px w-full origin-left bg-ink/75 transition-transform duration-200 ease-out ${
                      isCurrent ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </AppLink>
              );
            })}
          </nav>

          {/* Zone 3: Discreet theme & language controls + 1 primary action (drawer trigger below lg) */}
          <div className="flex items-center gap-2.5 xl:gap-4 shrink-0">
            <ThemeSelector className="hidden lg:inline-flex" />
            <LanguageSwitch className="hidden lg:inline-flex" />

            {onOpenAssistant && (
              <button
                type="button"
                onClick={onOpenAssistant}
                aria-label={assistantCopy.triggerAriaLabel}
                className="hidden lg:inline-flex h-9 items-center gap-1.5 rounded-sm border hairline bg-ink/[0.03] px-3 text-xs font-medium text-ink-muted whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-accent/55 hover:text-ink"
              >
                <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span className="hidden xl:inline">{assistantCopy.triggerLabel}</span>
              </button>
            )}

            <AppLink
              href={getPath('contact')}
              aria-current={isCurrentRoute('contact') ? 'page' : undefined}
              className={`living-btn hidden lg:inline-flex items-center justify-center rounded-sm border px-4 py-2 text-xs font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-all duration-200 ${
                isCurrentRoute('contact')
                  ? 'border-cta-bg bg-cta-bg text-cta-text'
                  : 'border-ink/20 bg-ink/[0.04] text-ink hover:border-cta-bg hover:bg-cta-bg hover:text-cta-text'
              }`}
            >
              {pages.nav.contactCta}
            </AppLink>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? content.a11y.closeMenu : content.a11y.openMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-ink transition-colors hover:bg-ink/10 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & tablet full-screen navigation panel */}
      {mobileOpen && (
        <div
          ref={mobileDialogRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label={content.a11y.mobileNav}
          className="fixed inset-0 z-30 flex flex-col justify-between overflow-y-auto bg-canvas px-5 sm:px-8 md:px-10 pt-24 md:pt-28 pb-[max(2.25rem,env(safe-area-inset-bottom))] lg:hidden"
        >
          <nav className="flex flex-col" aria-label={content.a11y.mobileNav}>
            {/* Collapsible Services accordion (auto-expands on service routes) */}
            <div className="border-b hairline">
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-list"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`flex min-h-[60px] w-full items-center justify-between gap-4 py-4 font-display text-2xl sm:text-[26px] font-medium tracking-[-0.02em] ${
                  isServicesActive ? 'text-accent' : 'text-ink'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span>{pages.nav.servicesTrigger}</span>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-200 ${
                      mobileServicesOpen
                        ? 'rotate-180 text-accent'
                        : isServicesActive
                          ? 'text-accent'
                          : 'text-ink-muted'
                    }`}
                    aria-hidden="true"
                  />
                </span>
                <span className="font-mono text-xs text-ink-quiet tabular-nums shrink-0">
                  01.
                </span>
              </button>

              {mobileServicesOpen && (
                <div id="mobile-services-list" className="pb-4 pl-1 space-y-1">
                  <AppLink
                    href={getPath('services')}
                    onClick={() => handleMobileNavClick(getPath('services'))}
                    aria-current={isCurrentRoute('services') ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center text-sm font-medium transition-colors ${
                      isCurrentRoute('services')
                        ? 'text-accent'
                        : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    {pages.nav.servicesOverviewLabel}
                  </AppLink>
                  {pages.nav.serviceItems.map((item) => {
                    const isCurrent = isCurrentRoute(item.routeId);
                    const targetHref = getPath(item.routeId);
                    return (
                      <AppLink
                        key={item.routeId}
                        href={targetHref}
                        onClick={() => handleMobileNavClick(targetHref)}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`flex min-h-[44px] items-center text-sm transition-colors ${
                          isCurrent
                            ? 'font-medium text-accent'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {item.label}
                      </AppLink>
                    );
                  })}
                </div>
              )}
            </div>

            {[
              ...primaryLinks,
              {routeId: 'faq' as RouteId, label: pages.nav.faq},
            ].map((link, idx) => {
              const isCurrent = isCurrentRoute(link.routeId);
              const targetHref = getPath(link.routeId);
              return (
                <AppLink
                  key={link.routeId}
                  href={targetHref}
                  onClick={() => handleMobileNavClick(targetHref)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`flex min-h-[60px] items-baseline justify-between gap-4 border-b hairline py-4 font-display text-2xl sm:text-[26px] font-medium tracking-[-0.02em] transition-colors hover:text-accent ${
                    isCurrent ? 'text-accent' : 'text-ink'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-ink-quiet tabular-nums shrink-0">
                    0{idx + 2}.
                  </span>
                </AppLink>
              );
            })}
          </nav>

          <div className="mt-10 space-y-6">
            <div className="space-y-2.5">
              <AppLink
                href={getPath('contact')}
                onClick={() => handleMobileNavClick(getPath('contact'))}
                aria-current={isCurrentRoute('contact') ? 'page' : undefined}
                className={`living-btn flex min-h-[48px] w-full items-center justify-center rounded-sm px-6 py-3.5 text-sm font-medium transition-all ${
                  isCurrentRoute('contact')
                    ? 'border border-accent bg-accent/15 text-ink'
                    : 'bg-cta-bg text-cta-text'
                }`}
              >
                {pages.nav.contactCta}
              </AppLink>

              {onOpenAssistant && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAssistant();
                  }}
                  aria-label={assistantCopy.triggerAriaLabel}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border hairline-strong bg-surface/60 px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-accent/55 hover:text-accent"
                >
                  <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{assistantCopy.footerTriggerLabel}</span>
                </button>
              )}

              <WhatsAppAction variant="mobile" onNavigate={handleMobileNavClick} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t hairline pt-5">
              <div className="flex min-w-0 flex-col gap-1 text-xs text-ink-quiet break-words">
                <span>{content.brand.email}</span>
                <span>{content.brand.serviceArea}</span>
              </div>
              <div className="flex items-center gap-3">
                <ThemeSelector placement="up" />
                <LanguageSwitch />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
