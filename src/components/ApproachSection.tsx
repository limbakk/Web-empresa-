import {useLanguage} from '../context/LanguageContext';
import {Reveal} from './Reveal';

export function ApproachSection() {
  const {content} = useLanguage();

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative bg-canvas py-20 sm:py-24 md:py-32 lg:py-36 border-t hairline"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-12 sm:gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial statement */}
          <div className="lg:col-span-5 min-w-0">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.02em] text-ink-muted">
                {content.approach.eyebrow}
              </p>
              <h2
                id="approach-heading"
                className="mt-4 font-display text-[clamp(1.85rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-ink"
              >
                {content.approach.heading}
              </h2>
              <p className="mt-6 max-w-[46ch] text-[15px] md:text-[16px] leading-[1.7] text-ink-muted">
                {content.approach.body}
              </p>
              <p className="mt-4 max-w-[46ch] text-xs leading-[1.6] text-ink-quiet">
                {content.approach.note}
              </p>
            </Reveal>
          </div>

          {/* Right principles stack */}
          <div className="lg:col-span-7 min-w-0">
            <Reveal delayMs={80}>
              <div className="border-t hairline">
                {content.approach.principles.map((principle) => (
                  <div
                    key={principle.title}
                    className="grid grid-cols-1 gap-3 border-b hairline py-6 sm:py-7 sm:grid-cols-12 sm:gap-8"
                  >
                    <h3 className="sm:col-span-5 font-display text-lg font-semibold leading-[1.3] tracking-[-0.015em] text-ink">
                      {principle.title}
                    </h3>
                    <p className="sm:col-span-7 text-[15px] leading-[1.66] text-ink-muted">
                      {principle.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* 4-phase working cadence row */}
        <Reveal delayMs={120}>
          <div className="mt-16 sm:mt-20 md:mt-28 border-t hairline pt-12 md:pt-16">
            <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-ink">
                {content.approach.cadenceHeading}
              </h3>
              <p className="text-xs text-ink-quiet">
                {content.approach.cadenceSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
              {content.approach.phases.map((phase) => (
                <div key={phase.index} className="min-w-0 space-y-3">
                  <span className="font-mono text-xs text-accent tabular-nums">
                    {phase.index}
                  </span>
                  <h4 className="font-display text-[17px] font-semibold leading-[1.3] tracking-[-0.015em] text-ink">
                    {phase.title}
                  </h4>
                  <p className="text-sm leading-[1.66] text-ink-muted">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-2">
              <a
                href="#contact"
                className="inline-flex min-h-[42px] items-center border-b border-ink/28 pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {content.approach.ctaLabel}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
