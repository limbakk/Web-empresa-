import {AppLink} from '../components/AppLink';
import {CtaBand} from '../components/CtaBand';
import {PageHeader} from '../components/PageHeader';
import {Reveal} from '../components/Reveal';
import {useLanguage} from '../context/LanguageContext';
import {PRICING_CONTENT} from '../data/pricingData';

export function ProcessPage() {
  const {locale, content, pages, getPath} = useLanguage();
  const page = pages.processPage;

  return (
    <>
      <PageHeader
        routeId="process"
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
      />

      <section className="bg-canvas-soft py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <Reveal>
            <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold tracking-[-0.024em] text-ink">
              {page.phasesHeading}
            </h2>
          </Reveal>

          <div className="mt-10 border-t hairline">
            {page.phases.map((phase, idx) => (
              <Reveal key={phase.index} delayMs={idx * 50}>
                <div className="grid grid-cols-1 gap-6 border-b hairline py-8 md:py-10 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-5 min-w-0">
                    <span className="font-mono text-xs text-accent tabular-nums">
                      {phase.index}
                    </span>
                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink">
                      {phase.title}
                    </h3>
                    <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.68] text-ink-muted">
                      {phase.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="rounded-sm border hairline bg-surface/80 p-5">
                      <p className="text-xs font-medium text-ink-quiet">
                        {page.clientInputLabel}
                      </p>
                      <p className="mt-2 text-sm leading-[1.62] text-ink-soft">
                        {phase.clientInput}
                      </p>
                    </div>
                    <div className="rounded-sm border hairline bg-surface/80 p-5">
                      <p className="text-xs font-medium text-ink-quiet">
                        {page.deliverableLabel}
                      </p>
                      <p className="mt-2 text-sm leading-[1.62] text-ink-soft">
                        {phase.deliverable}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t hairline bg-canvas py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7 min-w-0">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                {page.principlesHeading}
              </h2>
              <div className="mt-6 border-t hairline">
                {content.approach.principles.map((principle) => (
                  <div
                    key={principle.title}
                    className="grid grid-cols-1 gap-3 border-b hairline py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <h3 className="sm:col-span-5 font-display text-base font-semibold text-ink">
                      {principle.title}
                    </h3>
                    <p className="sm:col-span-7 text-sm leading-[1.66] text-ink-muted">
                      {principle.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={60} className="lg:col-span-5 min-w-0">
              <div className="rounded-sm border hairline bg-surface/85 p-6 sm:p-8 space-y-4">
                <h2 className="font-display text-xl font-semibold text-ink">
                  {page.pricingHeading}
                </h2>
                <p className="text-sm leading-[1.7] text-ink-muted">{page.pricingBody}</p>
                <p className="text-xs leading-[1.6] text-ink-quiet">{page.pricingNote}</p>
                <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <AppLink
                    href={getPath('pricing')}
                    className="inline-flex min-h-[40px] items-center border-b border-accent/60 pb-0.5 text-sm font-medium text-accent transition-colors hover:border-ink hover:text-ink"
                  >
                    {PRICING_CONTENT[locale].navLabel}
                  </AppLink>
                  <AppLink
                    href={getPath('faq')}
                    className="inline-flex min-h-[40px] items-center border-b border-ink/24 pb-0.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    {page.faqLinkLabel}
                  </AppLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand heading={page.ctaHeading} body={page.ctaBody} />
    </>
  );
}
