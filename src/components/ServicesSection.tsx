import {ArrowRight} from 'lucide-react';
import {useLanguage} from '../context/LanguageContext';
import {type CategoryKey} from '../data/agencyData';
import {Reveal} from './Reveal';

interface ServicesSectionProps {
  onSelectScope: (scope: CategoryKey) => void;
}

export function ServicesSection({onSelectScope}: ServicesSectionProps) {
  const {content} = useLanguage();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-canvas py-20 sm:py-24 md:py-32 lg:py-36 border-t hairline"
    >
      {/* Subtle theme-native atmospheric glow behind upper services */}
      <div
        aria-hidden="true"
        className="ambient-glow-header pointer-events-none absolute top-16 left-1/2 h-[420px] w-[72vw] -translate-x-1/2 rounded-full opacity-55"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-12 sm:pb-14 md:pb-20">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.02em] text-ink-muted">
                {content.services.eyebrow}
              </p>
              <h2
                id="services-heading"
                className="mt-4 font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.028em] text-ink"
              >
                {content.services.heading}
              </h2>
            </div>

            <p className="max-w-[40ch] text-sm md:text-[15px] leading-[1.65] text-ink-muted">
              {content.services.intro}
            </p>
          </div>
        </Reveal>

        {/* Asymmetric editorial grid with Problem -> Practical Benefits -> Tailored CTA */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-12">
          {content.services.items.map((service, idx) => {
            const isWide = service.span === 'wide';
            return (
              <Reveal
                key={service.id}
                delayMs={idx * 70}
                className={`h-full min-w-0 ${isWide ? 'lg:col-span-7' : 'lg:col-span-5'}`}
              >
                <article className="group relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-sm border hairline bg-surface/80 p-6 sm:p-8 md:p-10 transition-colors duration-300 hover:border-ink/22 hover:bg-surface-elevated">
                  {/* Subtle top hover specular line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div>
                    <span className="font-mono text-xs text-ink-quiet tabular-nums">
                      {service.index}
                    </span>

                    <h3 className="mt-5 md:mt-6 font-display text-[22px] sm:text-2xl md:text-[26px] font-semibold leading-[1.18] tracking-[-0.022em] text-ink">
                      {service.title}
                    </h3>

                    <p className="mt-3.5 max-w-[56ch] text-[15px] leading-[1.66] text-ink-muted">
                      {service.summary}
                    </p>

                    <div className="mt-6 border-t hairline pt-5">
                      <p className="text-xs font-medium text-ink-quiet">
                        {content.services.problemLabel}
                      </p>
                      <p className="mt-2 max-w-[56ch] text-[14px] leading-[1.62] text-ink-soft">
                        {service.problem}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 border-t hairline pt-6 flex flex-col gap-6">
                    <div>
                      <p className="text-xs font-medium text-ink-quiet mb-3">
                        {content.services.benefitsLabel}
                      </p>
                      <ul
                        className={`grid gap-x-8 gap-y-2 text-[13.5px] text-ink-soft ${
                          isWide ? 'sm:grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {service.deliverables.map((item) => (
                          <li key={item} className="leading-[1.5]">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onSelectScope(service.scopeKey)}
                        aria-label={content.a11y.inquireAbout(service.title)}
                        className="group/btn inline-flex min-h-[42px] items-center gap-2 border-b border-ink/28 pb-1 text-sm font-medium text-ink whitespace-nowrap transition-colors duration-200 hover:border-accent hover:text-accent"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
