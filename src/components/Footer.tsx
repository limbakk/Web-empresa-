import {Sparkles} from 'lucide-react';
import {useCookieConsent} from '../context/CookieConsentContext';
import {useLanguage} from '../context/LanguageContext';
import {ASSISTANT_UI_COPY} from '../data/assistantData';
import {LEGAL_UI_COPY} from '../data/legalData';
import {PRICING_CONTENT} from '../data/pricingData';
import {LEGAL_ROUTE_IDS, type RouteId} from '../data/routes';
import {AppLink} from './AppLink';
import {LanguageSwitch} from './LanguageSwitch';

interface FooterProps {
  onOpenAssistant?: () => void;
}

export function Footer({onOpenAssistant}: FooterProps = {}) {
  const {locale, routeId, isNotFound, content, pages, getPath} = useLanguage();
  const {openPreferences} = useCookieConsent();
  const legalUi = LEGAL_UI_COPY[locale];
  const assistantCopy = ASSISTANT_UI_COPY[locale];
  const currentYear = new Date().getFullYear();
  const isCurrentRoute = (id: RouteId) => !isNotFound && routeId === id;

  const companyLinks: {routeId: RouteId; label: string}[] = [
    {routeId: 'pricing', label: PRICING_CONTENT[locale].navLabel},
    {routeId: 'projects', label: pages.nav.projects},
    {routeId: 'process', label: pages.nav.process},
    {routeId: 'about', label: pages.nav.about},
    {routeId: 'faq', label: pages.footer.faqLabel},
    {routeId: 'contact', label: pages.footer.contactLabel},
  ];

  return (
    <footer className="border-t hairline bg-canvas">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 pt-12 md:pt-14 pb-[max(2.5rem,env(safe-area-inset-bottom))] md:pb-12">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-12">
          {/* Brand identity & contact details */}
          <div className="min-w-0 md:col-span-5 space-y-2.5">
            <AppLink
              href={getPath('home')}
              aria-current={isCurrentRoute('home') ? 'page' : undefined}
              className="inline-block font-display text-lg font-semibold tracking-[-0.02em] text-ink"
            >
              {content.brand.name}
            </AppLink>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted break-words">
              <span>{content.brand.domain}</span>
              <span aria-hidden="true" className="text-ink-quiet">·</span>
              <span>{content.brand.email}</span>
            </p>
            <p className="text-xs text-ink-quiet">{content.brand.serviceArea}</p>
          </div>

          {/* Services hub column */}
          <div className="min-w-0 md:col-span-4 space-y-3">
            <h2 className="text-xs font-medium text-ink-quiet">
              {pages.footer.servicesHeading}
            </h2>
            <ul className="space-y-1.5 text-sm text-ink-muted">
              <li>
                <AppLink
                  href={getPath('services')}
                  aria-current={isCurrentRoute('services') ? 'page' : undefined}
                  className={`inline-flex min-h-[36px] md:min-h-[30px] items-center transition-colors hover:text-ink ${
                    isCurrentRoute('services') ? 'font-medium text-ink' : ''
                  }`}
                >
                  {pages.footer.allServicesLabel}
                </AppLink>
              </li>
              {pages.nav.serviceItems.map((item) => {
                const isCurrent = isCurrentRoute(item.routeId);
                return (
                  <li key={item.routeId}>
                    <AppLink
                      href={getPath(item.routeId)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`inline-flex min-h-[36px] md:min-h-[30px] items-center transition-colors hover:text-ink ${
                        isCurrent ? 'font-medium text-accent' : ''
                      }`}
                    >
                      {item.label}
                    </AppLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Company & resources column */}
          <div className="min-w-0 md:col-span-3 space-y-3">
            <h2 className="text-xs font-medium text-ink-quiet">
              {pages.footer.companyHeading}
            </h2>
            <ul className="space-y-1.5 text-sm text-ink-muted">
              {companyLinks.map((link) => {
                const isCurrent = isCurrentRoute(link.routeId);
                return (
                  <li key={link.routeId}>
                    <AppLink
                      href={getPath(link.routeId)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`inline-flex min-h-[36px] md:min-h-[30px] items-center transition-colors hover:text-ink ${
                        isCurrent ? 'font-medium text-accent' : ''
                      }`}
                    >
                      {link.label}
                    </AppLink>
                  </li>
                );
              })}
              {onOpenAssistant && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenAssistant}
                    className="inline-flex min-h-[36px] md:min-h-[30px] items-center gap-1.5 transition-colors hover:text-accent"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>{assistantCopy.footerTriggerLabel}</span>
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Quiet bottom legal row with dedicated legal routes, cookie status trigger, and language mirror */}
        <div className="mt-12 md:mt-14 flex flex-col gap-5 border-t hairline pt-7 text-xs text-ink-quiet xl:flex-row xl:items-center xl:justify-between">
          <p className="tabular-nums break-words">
            {content.footer.copyright(currentYear, content.brand.legalEntity)}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LEGAL_ROUTE_IDS.map((id) => {
              const isCurrent = isCurrentRoute(id);
              return (
                <AppLink
                  key={id}
                  href={getPath(id)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`inline-flex min-h-[36px] md:min-h-0 items-center transition-colors hover:text-ink whitespace-nowrap ${
                    isCurrent ? 'font-medium text-ink underline decoration-accent underline-offset-4' : ''
                  }`}
                >
                  {legalUi.footerLinks[id]}
                </AppLink>
              );
            })}
            <button
              type="button"
              onClick={openPreferences}
              className="inline-flex min-h-[36px] md:min-h-0 items-center transition-colors hover:text-ink whitespace-nowrap"
            >
              {legalUi.cookiePreferencesTrigger}
            </button>
            <LanguageSwitch />
          </div>
        </div>
      </div>
    </footer>
  );
}
