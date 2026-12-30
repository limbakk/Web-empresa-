/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useState} from 'react';
import {AssistantDrawer} from './components/AssistantDrawer';
import {CookiePreferencesModal} from './components/CookiePreferencesModal';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {ProjectDrawer} from './components/ProjectDrawer';
import {CookieConsentProvider} from './context/CookieConsentContext';
import {LanguageProvider, useLanguage} from './context/LanguageContext';
import {ThemeProvider} from './context/ThemeContext';
import {type CategoryKey, SERVICE_KEY_BY_ROUTE} from './data/routes';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {FaqPage} from './pages/FaqPage';
import {HomePage} from './pages/HomePage';
import {LegalDocumentPage} from './pages/LegalDocumentPage';
import {NotFoundPage} from './pages/NotFoundPage';
import {PricingPage} from './pages/PricingPage';
import {ProcessPage} from './pages/ProcessPage';
import {ProjectsPage} from './pages/ProjectsPage';
import {ServiceCommercialPage} from './pages/ServiceCommercialPage';
import {ServicesOverviewPage} from './pages/ServicesOverviewPage';

function AgencySite() {
  const {content, routeId, isNotFound, navigateToContact, registerBeforeSwap} =
    useLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);

  useEffect(() => {
    return registerBeforeSwap(() => {
      setSelectedProjectId(null);
      setAssistantOpen(false);
    });
  }, [registerBeforeSwap]);

  // Lightweight delegated pointer tracker for restrained surface lighting on fine pointers only
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointerMq.matches || reducedMq.matches) return;

    let rafId = 0;
    let activeEl: HTMLElement | null = null;
    let lastX = 0;
    let lastY = 0;

    const updateVars = () => {
      rafId = 0;
      if (!activeEl) return;
      const rect = activeEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = ((lastX - rect.left) / rect.width) * 100;
      const y = ((lastY - rect.top) / rect.height) * 100;
      activeEl.style.setProperty('--px', `${x.toFixed(1)}%`);
      activeEl.style.setProperty('--py', `${y.toFixed(1)}%`);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const target = (event.target as Element | null)?.closest<HTMLElement>('.living-surface') ?? null;
      if (activeEl && activeEl !== target) {
        activeEl.removeAttribute('data-pointer-active');
      }
      activeEl = target;
      if (!activeEl) return;
      activeEl.setAttribute('data-pointer-active', 'true');
      lastX = event.clientX;
      lastY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateVars);
      }
    };

    const onPointerLeave = () => {
      if (activeEl) {
        activeEl.removeAttribute('data-pointer-active');
        activeEl = null;
      }
    };

    document.addEventListener('pointermove', onPointerMove, {passive: true});
    document.addEventListener('pointerleave', onPointerLeave, {passive: true});
    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (activeEl) activeEl.removeAttribute('data-pointer-active');
    };
  }, []);

  const handleInquireFromDrawer = useCallback(
    (scope: CategoryKey) => {
      navigateToContact(scope);
    },
    [navigateToContact],
  );

  const renderPage = () => {
    if (isNotFound) return <NotFoundPage />;

    const serviceScope = SERVICE_KEY_BY_ROUTE[routeId];
    if (serviceScope) {
      return (
        <ServiceCommercialPage
          key={routeId}
          scopeKey={serviceScope}
          onOpenProjectId={setSelectedProjectId}
        />
      );
    }

    switch (routeId) {
      case 'home':
        return <HomePage onOpenProjectId={setSelectedProjectId} />;
      case 'services':
        return <ServicesOverviewPage />;
      case 'pricing':
        return <PricingPage />;
      case 'projects':
        return <ProjectsPage onOpenProjectId={setSelectedProjectId} />;
      case 'process':
        return <ProcessPage />;
      case 'about':
        return <AboutPage />;
      case 'faq':
        return <FaqPage />;
      case 'contact':
        return <ContactPage />;
      case 'legalNotice':
      case 'privacyPolicy':
      case 'cookiePolicy':
      case 'termsOfService':
        return <LegalDocumentPage key={routeId} routeId={routeId} />;
      default:
        return <HomePage onOpenProjectId={setSelectedProjectId} />;
    }
  };

  return (
    <div className="app-root min-h-screen flex flex-col bg-canvas text-ink">

      {/* Accessible skip link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-cta-bg focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-cta-text"
      >
        {content.a11y.skipToContent}
      </a>

      <Navbar onOpenAssistant={() => setAssistantOpen(true)} />

      <div className="page-stage flex flex-1 flex-col">
        <main id="main-content" className="flex-1">
          {renderPage()}
        </main>

        <Footer onOpenAssistant={() => setAssistantOpen(true)} />
      </div>

      <ProjectDrawer
        projectId={selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
        onInquire={handleInquireFromDrawer}
      />

      <AssistantDrawer
        isOpen={assistantOpen}
        onClose={() => setAssistantOpen(false)}
      />

      <CookiePreferencesModal />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <CookieConsentProvider>
          <AgencySite />
        </CookieConsentProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
