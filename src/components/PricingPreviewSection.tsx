import {ArrowRight, Info} from 'lucide-react';
import {useLanguage} from '../context/LanguageContext';
import {PRICING_CONTENT} from '../data/pricingData';
import {type CategoryKey} from '../data/routes';
import {AppLink} from './AppLink';
import {HorizontalCarousel} from './HorizontalCarousel';
import {Reveal} from './Reveal';

interface PricingPreviewSectionProps {
  variant: 'home' | 'service';
  scopeKey?: CategoryKey;
}

export function PricingPreviewSection({variant, scopeKey}: PricingPreviewSectionProps) {
  const {locale, getPath, getContactPath} = useLanguage();
  const pricing = PRICING_CONTENT[locale];

  if (variant === 'home') {
    const preview = pricing.homePreview;
    return (
      <section
        id="pricing-preview"
        aria-labelledby="home-pricing-heading"
        className="relative overflow-hidden bg-canvas py-20 sm:py-24 md:py-28"
      >
        <div aria-hidden="true" className="scene-horizon absolute inset-x-0 top-0" />
        <div
          aria-hidden="true"
          className="ambient-glow-header pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[62vw] -translate-x-1/2 rounded-full opacity-40"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <Reveal>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between pb-10 md:pb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.03em] text-accent">
                  {preview.eyebrow}
                </p>
                <h2
                  id="home-pricing-heading"
                  className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-ink"
                >
                  {preview.heading}
                </h2>
                <p className="mt-3.5 max-w-[54ch] text-sm md:text-[15.5px] leading-[1.64] text-ink-muted">
                  {preview.intro}
                </p>
              </div>

              <AppLink
                href={getPath('pricing')}
                className="group inline-flex min-h-[42px] items-center gap-2 border-b border-ink/28 pb-1 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors hover:border-accent hover:text-accent self-start md:self-auto"
              >
                <span>{preview.viewAllCta}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </AppLink>
            </div>
          </Reveal>

          <HorizontalCarousel ariaLabel={preview.heading} preset="pricing">
            {preview.cards.map((card, idx) => (
              <article
                key={card.scopeKey}
                className="pricing-plate living-surface group flex h-full min-w-0 flex-col justify-between border-t hairline-strong bg-gradient-to-b from-surface/75 via-surface/35 to-transparent p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-base font-semibold tracking-[-0.015em] text-ink">
                      {card.title}
                    </h3>
                    <span className="font-mono text-[11px] text-ink-quiet tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-5 font-display text-[clamp(1.75rem,2.5vw,2.35rem)] font-semibold leading-[1.08] tracking-[-0.032em] text-ink tabular-nums">
                    {card.primaryLine}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t hairline pt-5 text-xs leading-[1.58] text-ink-muted tabular-nums">
                    {card.secondaryLines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t hairline">
                  <AppLink
                    href={`${getPath('pricing')}#${card.scopeKey}`}
                    className="group/link inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-ink-soft transition-colors hover:text-accent"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </AppLink>
                </div>
              </article>
            ))}
          </HorizontalCarousel>

          <p className="mt-7 flex items-start gap-2.5 text-xs leading-[1.6] text-note/90">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{preview.provisionalNote}</span>
          </p>
        </div>
      </section>
    );
  }

  // Contextual pricing preview strip inside ServiceDetailPage
  const key = scopeKey ?? 'websites';
  const servicePreview = pricing.servicePreview;

  return (
    <section
      aria-labelledby="service-pricing-heading"
      className="border-t hairline bg-canvas py-12 sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between pb-6">
          <div className="max-w-2xl">
            <h2
              id="service-pricing-heading"
              className="font-display text-[clamp(1.4rem,2.3vw,1.9rem)] font-semibold tracking-[-0.022em] text-ink"
            >
              {servicePreview.heading}
            </h2>
            <p className="mt-2 flex items-start gap-2 text-xs leading-[1.55] text-note/90">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{servicePreview.note}</span>
            </p>
          </div>

          <AppLink
            href={`${getPath('pricing')}#${key}`}
            className="group inline-flex min-h-[40px] items-center gap-2 border-b border-ink/28 pb-0.5 text-xs font-medium text-ink whitespace-nowrap shrink-0 transition-colors hover:border-accent hover:text-accent self-start md:self-auto"
          >
            <span>{servicePreview.viewFullPricingCta}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </AppLink>
        </div>

        {(key === 'websites' || key === 'applications') && (
          <HorizontalCarousel ariaLabel={servicePreview.heading} preset="pricing">
            {pricing.sections[key].tiers.map((tier) => (
              <div
                key={tier.id}
                className="living-surface flex h-full flex-col justify-between rounded-sm border hairline bg-surface/80 p-5"
              >
                <div>
                  <p className="text-xs font-medium text-ink-muted">{tier.name}</p>
                  <p className="mt-1.5 font-display text-xl font-semibold text-ink tabular-nums">
                    {tier.priceDisplay}
                  </p>
                  <p className="mt-2 text-xs leading-[1.55] text-ink-muted">
                    {tier.idealFor}
                  </p>
                </div>
                <p className="mt-3.5 border-t hairline pt-2.5 text-[11px] leading-[1.45] text-ink-quiet">
                  {tier.priceNote}
                </p>
              </div>
            ))}
          </HorizontalCarousel>
        )}

        {key === 'maintenance' && (
          <HorizontalCarousel ariaLabel={servicePreview.heading} preset="card">
            {pricing.sections.maintenance.rates.map((rate) => (
              <div
                key={rate.id}
                className="living-surface flex h-full flex-col rounded-sm border hairline bg-surface/80 p-5"
              >
                <p className="text-xs font-medium text-ink-muted">{rate.label}</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-ink tabular-nums">
                  {rate.priceDisplay}
                  <span className="ml-1 font-sans text-xs font-normal text-ink-quiet">
                    {rate.unitLabel}
                  </span>
                </p>
                <p className="mt-2 text-xs leading-[1.55] text-ink-muted">
                  {rate.description}
                </p>
              </div>
            ))}
          </HorizontalCarousel>
        )}

        {key === 'seo' && (
          <div className="living-surface flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-sm border hairline bg-surface/80 p-5 sm:p-6">
            <div className="max-w-2xl space-y-1.5">
              <p className="font-display text-lg sm:text-xl font-semibold text-ink">
                {pricing.sections.seo.priceDisplay}
              </p>
              <p className="text-sm leading-[1.6] text-ink-muted">
                {pricing.sections.seo.body}
              </p>
              <p className="text-xs leading-[1.55] text-ink-quiet">
                {pricing.sections.seo.note}
              </p>
            </div>
            <AppLink
              href={getContactPath('seo')}
              className="group inline-flex min-h-[40px] items-center gap-1.5 border-b border-ink/28 pb-0.5 text-xs font-medium text-ink whitespace-nowrap shrink-0 transition-colors hover:border-accent hover:text-accent self-start sm:self-auto"
            >
              <span>{pricing.sections.seo.ctaLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </AppLink>
          </div>
        )}

        {(key === 'social' || key === 'media' || key === 'merchandising' || key === 'ai') && (
          <div className="living-surface flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-sm border hairline bg-surface/80 p-5 sm:p-6">
            <div className="max-w-2xl space-y-1.5">
              <p className="font-display text-lg sm:text-xl font-semibold text-ink">
                {locale === 'es-ES'
                  ? 'Presupuesto a medida · [Tarifa pendiente de definir]'
                  : 'Custom quotation · [Pricing pending definition]'}
              </p>
              <p className="text-sm leading-[1.6] text-ink-muted">
                {locale === 'es-ES'
                  ? key === 'social'
                    ? 'La gestión mensual, plataformas y volumen de contenidos se presupuestan según cada negocio. Google Ads y otras campañas publicitarias se definen siempre como servicios independientes.'
                    : key === 'media'
                      ? 'La duración de sesión, entregables, edición y licencias se estiman por proyecto. Cuando se requieren rodajes o equipos externos especializados, su coste se detalla antes de confirmar.'
                      : key === 'ai'
                        ? 'Tarifa, límites de uso, proveedor tecnológico y garantías pendientes de presupuesto personalizado. Esta oferta inicial cubre un chatbot informativo en web y no incluye reservas automáticas, CRM, gestión de pedidos ni automatizaciones externas.'
                        : 'No publicamos precios cerrados ni pedidos mínimos: el diseño, materiales, impresión y envío dependen de las especificaciones y del proveedor externo seleccionado.'
                  : key === 'social'
                    ? 'Monthly management, platforms, and content cadence are quoted per business. Google Ads and paid advertising campaigns are always scoped and quoted separately.'
                    : key === 'media'
                      ? 'Session length, deliverables, editing scope, and usage rights are quoted per brief. External specialist production costs are detailed before approval.'
                      : key === 'ai'
                        ? 'Pricing, usage limits, technology provider, and guarantees remain pending custom quotation. This initial offering covers an informational website chatbot and excludes automated bookings, CRM integrations, order management, and external automation.'
                        : 'No flat prices or minimum order quantities are published: artwork, materials, printing, and shipping depend on project specs and the external supplier selected.'}
              </p>
            </div>
            <AppLink
              href={getContactPath(key)}
              className="group inline-flex min-h-[40px] items-center gap-1.5 border-b border-ink/28 pb-0.5 text-xs font-medium text-ink whitespace-nowrap shrink-0 transition-colors hover:border-accent hover:text-accent self-start sm:self-auto"
            >
              <span>
                {locale === 'es-ES' ? 'Solicitar presupuesto' : 'Request a quotation'}
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </AppLink>
          </div>
        )}
      </div>
    </section>
  );
}
