import {ArrowRight, Info} from 'lucide-react';
import {type ReactNode} from 'react';
import {AppLink} from '../components/AppLink';
import {CtaBand} from '../components/CtaBand';
import {HorizontalCarousel} from '../components/HorizontalCarousel';
import {PageHeader} from '../components/PageHeader';
import {Reveal} from '../components/Reveal';
import {useLanguage} from '../context/LanguageContext';
import {PRICING_CONTENT, type PriceKind} from '../data/pricingData';
import {type CategoryKey} from '../data/routes';

function renderWithPlaceholders(text: string): ReactNode {
  const parts = text.split(/(\[[^[\]]+\])/g);
  return parts.map((part, idx) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span key={idx} className="font-mono text-[0.92em] text-note/95">
          {part}
        </span>
      );
    }
    return part;
  });
}

function getKindTag(kind: PriceKind, pricing: (typeof PRICING_CONTENT)['es-ES']): string {
  switch (kind) {
    case 'starting_at':
      return pricing.referenceTagStarting;
    case 'custom_quote':
      return pricing.referenceTagCustom;
    case 'recurring':
      return pricing.referenceTagRecurring;
    case 'unit':
      return pricing.referenceTagUnit;
    case 'hourly':
      return pricing.referenceTagHourly;
  }
}

export function PricingPage() {
  const {locale, getPath, getContactPath} = useLanguage();
  const pricing = PRICING_CONTENT[locale];

  const renderTierSection = (
    id: Extract<CategoryKey, 'websites' | 'applications'>,
    bgClass: string,
  ) => {
    const section = pricing.sections[id];
    return (
      <section
        id={id}
        aria-labelledby={`pricing-${id}-heading`}
        className={`scroll-mt-24 border-t hairline ${bgClass} py-16 sm:py-20 md:py-24`}
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <Reveal>
            <div className="max-w-2xl pb-10 sm:pb-12">
              <span className="font-mono text-xs text-accent tabular-nums">
                {section.index}
              </span>
              <h2
                id={`pricing-${id}-heading`}
                className="mt-3 font-display text-[clamp(1.65rem,2.8vw,2.45rem)] font-semibold leading-[1.12] tracking-[-0.026em] text-ink"
              >
                {section.heading}
              </h2>
              <p className="mt-3.5 text-[15px] leading-[1.66] text-ink-muted">
                {section.intro}
              </p>
            </div>
          </Reveal>

          <HorizontalCarousel ariaLabel={section.heading} preset="pricing">
            {section.tiers.map((tier) => {
              const isCustom = tier.kind === 'custom_quote';
              return (
                <article
                  key={tier.id}
                  className="living-surface flex h-full min-w-0 flex-col justify-between rounded-sm border hairline bg-surface/85 p-6 sm:p-8"
                >
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-medium text-ink-muted">
                        {getKindTag(tier.kind, pricing)}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.022em] text-ink">
                        {tier.name}
                      </h3>
                      <p
                        className={`mt-3 font-display text-[1.85rem] sm:text-3xl font-semibold leading-[1.15] tracking-[-0.03em] tabular-nums ${
                          isCustom ? 'text-ink-soft' : 'text-ink'
                        }`}
                      >
                        {tier.priceDisplay}
                      </p>
                      <p className="mt-2 text-xs leading-[1.55] text-ink-quiet">
                        {renderWithPlaceholders(tier.priceNote)}
                      </p>
                    </div>

                    <div className="space-y-4 border-t hairline pt-5 text-sm leading-[1.62] text-ink-muted">
                      <div>
                        <p className="text-xs font-medium text-ink">
                          {pricing.idealForLabel}
                        </p>
                        <p className="mt-1">{tier.idealFor}</p>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-ink">
                          {pricing.scopeLabel}
                        </p>
                        <p className="mt-1">{tier.scopeSummary}</p>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-ink">
                          {pricing.differenceLabel}
                        </p>
                        <p className="mt-1">{tier.differenceNote}</p>
                      </div>
                    </div>

                    <div className="border-t hairline pt-5">
                      <p className="text-xs font-medium text-note/90">
                        {pricing.pendingLabel}
                      </p>
                      <ul className="mt-2.5 space-y-2 text-xs leading-[1.58] text-ink-muted">
                        {tier.pendingDetails.map((detail) => (
                          <li key={detail} className="border-b hairline pb-2 last:border-b-0 last:pb-0">
                            {renderWithPlaceholders(detail)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t hairline">
                    <AppLink
                      href={getContactPath(id)}
                      className={`living-btn group inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm border px-5 py-2.5 text-xs font-medium ${
                        isCustom
                          ? 'hairline-strong bg-transparent text-ink hover:border-ink/50 hover:bg-ink/[0.05]'
                          : 'border-accent/45 bg-accent/[0.08] text-ink hover:border-accent hover:bg-accent/[0.15]'
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </AppLink>
                  </div>
                </article>
              );
            })}
          </HorizontalCarousel>
        </div>
      </section>
    );
  };

  return (
    <>
      <PageHeader
        routeId="pricing"
        eyebrow={pricing.eyebrow}
        title={pricing.title}
        lead={pricing.lead}
      >
        <div
          role="note"
          className="w-full max-w-3xl rounded-sm border border-note/30 bg-note/[0.06] p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-note"
              aria-hidden="true"
            />
            <div className="min-w-0 space-y-1.5">
              <p className="text-sm font-medium text-note">
                {pricing.provisionalBannerTitle}
              </p>
              <p className="text-xs sm:text-[13px] leading-[1.68] text-ink-soft">
                {renderWithPlaceholders(pricing.provisionalBannerBody)}
              </p>
            </div>
          </div>
        </div>
      </PageHeader>

      {/* Quick anchor jump strip */}
      <nav
        aria-label={pricing.navLabel}
        className="border-t hairline bg-canvas py-4"
      >
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center gap-x-6 gap-y-2 px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 text-xs font-medium text-ink-muted">
          <a href="#websites" className="py-1.5 transition-colors hover:text-ink">
            01. {pricing.sections.websites.heading}
          </a>
          <a href="#applications" className="py-1.5 transition-colors hover:text-ink">
            02. {pricing.sections.applications.heading}
          </a>
          <a href="#maintenance" className="py-1.5 transition-colors hover:text-ink">
            03. {pricing.sections.maintenance.heading}
          </a>
          <a href="#seo" className="py-1.5 transition-colors hover:text-ink">
            04. {pricing.sections.seo.heading}
          </a>
        </div>
      </nav>

      {/* Websites */}
      {renderTierSection('websites', 'bg-canvas-soft')}

      {/* Applications & Custom Digital Solutions */}
      {renderTierSection('applications', 'bg-canvas')}

      {/* Maintenance, Hosting & Support Rates */}
      <section
        id="maintenance"
        aria-labelledby="pricing-maintenance-heading"
        className="scroll-mt-24 border-t hairline bg-canvas-soft py-16 sm:py-20 md:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <Reveal>
            <div className="max-w-2xl pb-10 sm:pb-12">
              <span className="font-mono text-xs text-accent tabular-nums">
                {pricing.sections.maintenance.index}
              </span>
              <h2
                id="pricing-maintenance-heading"
                className="mt-3 font-display text-[clamp(1.65rem,2.8vw,2.45rem)] font-semibold leading-[1.12] tracking-[-0.026em] text-ink"
              >
                {pricing.sections.maintenance.heading}
              </h2>
              <p className="mt-3.5 text-[15px] leading-[1.66] text-ink-muted">
                {pricing.sections.maintenance.intro}
              </p>
            </div>
          </Reveal>

          <HorizontalCarousel
            ariaLabel={pricing.sections.maintenance.heading}
            preset="card"
          >
            {pricing.sections.maintenance.rates.map((rate) => (
              <article
                key={rate.id}
                className="living-surface flex h-full min-w-0 flex-col justify-between rounded-sm border hairline bg-surface/85 p-6"
              >
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    {getKindTag(rate.kind, pricing)}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-[1.28] text-ink">
                    {rate.label}
                  </h3>
                  <p className="mt-4 font-display text-3xl font-semibold text-ink tabular-nums">
                    {rate.priceDisplay}
                    <span className="ml-1 font-sans text-xs font-normal text-ink-quiet">
                      {rate.unitLabel}
                    </span>
                  </p>
                  <p className="mt-4 text-sm leading-[1.62] text-ink-muted">
                    {rate.description}
                  </p>
                </div>

                <p className="mt-5 border-t hairline pt-4 text-xs leading-[1.58] text-ink-quiet">
                  {renderWithPlaceholders(rate.pendingCondition)}
                </p>
              </article>
            ))}
          </HorizontalCarousel>
        </div>
      </section>

      {/* SEO & AEO custom quotation block */}
      <section
        id="seo"
        aria-labelledby="pricing-seo-heading"
        className="scroll-mt-24 border-t hairline bg-canvas py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <div className="living-surface flex flex-col gap-6 md:flex-row md:items-center md:justify-between rounded-sm border hairline bg-surface/85 p-6 sm:p-9">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono text-xs text-accent tabular-nums">
                {pricing.sections.seo.index}
              </span>
              <h2
                id="pricing-seo-heading"
                className="font-display text-2xl sm:text-[1.85rem] font-semibold tracking-[-0.022em] text-ink"
              >
                {pricing.sections.seo.heading} —{' '}
                <span className="text-ink-soft">{pricing.sections.seo.priceDisplay}</span>
              </h2>
              <p className="text-sm sm:text-[15px] leading-[1.66] text-ink-muted">
                {pricing.sections.seo.body}
              </p>
              <p className="text-xs leading-[1.6] text-ink-quiet">
                {pricing.sections.seo.note}
              </p>
            </div>

            <AppLink
              href={getContactPath('seo')}
              className="living-btn group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm border hairline-strong px-5 py-2.5 text-xs font-medium text-ink whitespace-nowrap shrink-0 hover:border-accent hover:text-accent self-start md:self-auto"
            >
              <span>{pricing.sections.seo.ctaLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </AppLink>
          </div>
        </div>
      </section>

      {/* Starting vs Custom comparison note & Pending commercial policies table */}
      <section className="border-t hairline bg-canvas-soft py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 space-y-16">
          <div>
            <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold tracking-[-0.022em] text-ink">
              {pricing.comparisonNote.heading}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 border-t hairline pt-8">
              <div className="space-y-2.5">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {pricing.comparisonNote.startingTitle}
                </h3>
                <p className="text-sm leading-[1.68] text-ink-muted">
                  {pricing.comparisonNote.startingBody}
                </p>
              </div>
              <div className="space-y-2.5">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {pricing.comparisonNote.customTitle}
                </h3>
                <p className="text-sm leading-[1.68] text-ink-muted">
                  {pricing.comparisonNote.customBody}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold tracking-[-0.022em] text-ink">
              {pricing.pendingPolicies.heading}
            </h2>
            <p className="mt-3 max-w-[66ch] text-sm sm:text-[15px] leading-[1.66] text-ink-muted">
              {pricing.pendingPolicies.intro}
            </p>

            <div className="mt-8 divide-y hairline border-y hairline">
              {pricing.pendingPolicies.items.map((item) => (
                <div
                  key={item.topic}
                  className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:gap-6 md:items-baseline"
                >
                  <p className="font-medium text-sm text-ink md:col-span-4">
                    {item.topic}
                  </p>
                  <p className="font-mono text-xs text-note/95 md:col-span-3">
                    {item.status}
                  </p>
                  <p className="text-xs sm:text-[13px] leading-[1.6] text-ink-muted md:col-span-5">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent browsing vs explicit contracting note */}
          <div className="rounded-sm border hairline bg-surface/80 p-6 sm:p-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-lg font-semibold text-ink">
                {pricing.legalNotice.heading}
              </h2>
              <p className="text-sm leading-[1.66] text-ink-muted">
                {pricing.legalNotice.body}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 shrink-0 text-xs font-medium">
              <AppLink
                href={getPath('termsOfService')}
                className="inline-flex min-h-[38px] items-center text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent"
              >
                {pricing.legalNotice.termsLinkLabel}
              </AppLink>
              <AppLink
                href={getPath('contact')}
                className="inline-flex min-h-[38px] items-center gap-1.5 text-accent transition-colors hover:text-ink"
              >
                <span>{pricing.legalNotice.contactLinkLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand heading={pricing.ctaHeading} body={pricing.ctaBody} />
    </>
  );
}
