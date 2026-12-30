import {ArrowRight} from 'lucide-react';
import {AppLink} from '../components/AppLink';
import {useLanguage} from '../context/LanguageContext';
import {PRICING_CONTENT} from '../data/pricingData';

export function NotFoundPage() {
  const {locale, pages, getPath} = useLanguage();
  const isEs = locale === 'es-ES';

  return (
    <section className="relative flex min-h-[72svh] items-center bg-canvas pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div
        aria-hidden="true"
        className="ambient-glow-header pointer-events-none absolute -top-16 right-0 h-[380px] w-[55vw] rounded-full opacity-55"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs text-accent tabular-nums">404</p>
            <h1 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
              {pages.nav.notFoundHeading}
            </h1>
            <p className="max-w-[52ch] text-[15.5px] leading-[1.68] text-ink-muted">
              {pages.nav.notFoundBody}
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <AppLink
                href={getPath('home')}
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-cta-bg px-6 py-3 text-sm font-medium text-cta-text whitespace-nowrap transition-colors hover:bg-cta-hover"
              >
                <span>{pages.nav.notFoundHomeCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </AppLink>
              <AppLink
                href={getPath('services')}
                className="inline-flex min-h-[44px] items-center border-b border-ink/24 pb-0.5 text-sm font-medium text-ink-muted whitespace-nowrap transition-colors hover:border-ink/65 hover:text-ink"
              >
                {pages.nav.notFoundServicesCta}
              </AppLink>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-sm border hairline bg-surface/80 p-6 sm:p-8 space-y-6">
            <h2 className="text-xs font-medium text-ink-quiet">
              {isEs ? 'Accesos directos a nuestros servicios' : 'Direct links to our services'}
            </h2>
            <ul className="divide-y hairline border-t hairline">
              {pages.nav.serviceItems.map((item) => (
                <li key={item.routeId}>
                  <AppLink
                    href={getPath(item.routeId)}
                    className="group flex min-h-[52px] items-center justify-between gap-4 py-3 text-sm transition-colors hover:text-accent"
                  >
                    <span className="min-w-0">
                      <span className="block font-medium text-ink group-hover:text-accent">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-[1.45] text-ink-quiet">
                        {item.desc}
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-ink-quiet transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </AppLink>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t hairline pt-5 text-xs font-medium">
              <AppLink
                href={getPath('pricing')}
                className="inline-flex min-h-[36px] sm:min-h-0 items-center text-ink-muted transition-colors hover:text-ink"
              >
                {PRICING_CONTENT[locale].navLabel}
              </AppLink>
              <AppLink
                href={getPath('projects')}
                className="inline-flex min-h-[36px] sm:min-h-0 items-center text-ink-muted transition-colors hover:text-ink"
              >
                {pages.nav.projects}
              </AppLink>
              <AppLink
                href={getPath('faq')}
                className="inline-flex min-h-[36px] sm:min-h-0 items-center text-ink-muted transition-colors hover:text-ink"
              >
                {pages.nav.faq}
              </AppLink>
              <AppLink
                href={getPath('contact')}
                className="inline-flex min-h-[36px] sm:min-h-0 items-center text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent"
              >
                {pages.nav.contactCta}
              </AppLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
