import {ChevronDown} from 'lucide-react';
import {type KeyboardEvent, useRef, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {AppLink} from './AppLink';
import {Reveal} from './Reveal';

interface SeoAeoSectionProps {
  showFaq?: boolean;
  compact?: boolean;
}

export function SeoAeoSection({showFaq = true, compact = false}: SeoAeoSectionProps) {
  const {content, getContactPath} = useLanguage();
  const [activePillarId, setActivePillarId] = useState(content.seoAeo.pillars[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activePillar =
    content.seoAeo.pillars.find((pillar) => pillar.id === activePillarId) ??
    content.seoAeo.pillars[0];

  const handlePillarKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = content.seoAeo.pillars.length;
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActivePillarId(content.seoAeo.pillars[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="search"
      aria-labelledby="search-heading"
      className={`relative border-t hairline overflow-hidden ${
        compact
          ? 'bg-canvas-soft py-12 sm:py-14 md:py-16'
          : 'bg-canvas-soft py-20 sm:py-24 md:py-32 lg:py-36'
      }`}
    >
      {/* Subtle theme-native atmospheric wash */}
      <div
        aria-hidden="true"
        className="ambient-glow-secondary pointer-events-none absolute right-0 top-1/3 h-[500px] w-[48vw] rounded-full opacity-55"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
        <Reveal>
          <div className={compact ? 'max-w-3xl pb-7 sm:pb-8' : 'max-w-3xl pb-12 sm:pb-14 md:pb-16'}>
            <p className="text-xs font-medium tracking-[0.02em] text-accent">
              {content.seoAeo.eyebrow}
            </p>
            <h2
              id="search-heading"
              className={
                compact
                  ? 'mt-2.5 font-display text-[clamp(1.45rem,2.4vw,2rem)] font-semibold leading-[1.14] tracking-[-0.024em] text-ink'
                  : 'mt-4 font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.028em] text-ink'
              }
            >
              {content.seoAeo.heading}
            </h2>
            {!compact && (
              <p className="mt-5 max-w-[60ch] text-[15px] md:text-[16px] leading-[1.68] text-ink-muted">
                {content.seoAeo.intro}
              </p>
            )}
          </div>
        </Reveal>

        {/* Concise semantic definition list for SEO & AEO */}
        <Reveal delayMs={40}>
          <div className={compact ? 'mb-7 sm:mb-8 border-t hairline pt-5' : 'mb-12 sm:mb-14 border-t hairline pt-8'}>
            <h3 className="sr-only">{content.seoAeo.definitionsHeading}</h3>
            <dl className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-12">
              {content.seoAeo.definitions.map((item) => (
                <div key={item.term} className="min-w-0">
                  <dt className="font-display text-sm sm:text-base font-semibold tracking-[-0.015em] text-ink">
                    {item.term}
                  </dt>
                  <dd className="mt-1.5 max-w-[54ch] text-xs sm:text-sm leading-[1.6] text-ink-muted">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* Interactive capability switcher with wrap-safe per-tab indicator */}
        <Reveal delayMs={80}>
          <div className={compact ? 'border-t border-b hairline py-6 sm:py-8' : 'border-t border-b hairline py-8 sm:py-10 md:py-12'}>
            <div
              role="tablist"
              aria-label={content.a11y.seoTablist}
              className="flex flex-wrap gap-x-6 sm:gap-x-8 gap-y-2 border-b hairline pb-3"
            >
              {content.seoAeo.pillars.map((pillar, idx) => {
                const isActive = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`seo-tab-${pillar.id}`}
                    type="button"
                    role="tab"
                    tabIndex={isActive ? 0 : -1}
                    aria-selected={isActive}
                    aria-controls="seo-pillar-panel"
                    onClick={() => setActivePillarId(pillar.id)}
                    onKeyDown={(event) => handlePillarKeyDown(event, idx)}
                    className={`relative inline-flex min-h-[42px] items-center pb-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                      isActive ? 'text-ink' : 'text-ink-quiet hover:text-ink-soft'
                    }`}
                  >
                    {pillar.label}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] transition-opacity duration-200 ${
                        isActive
                          ? 'bg-gradient-to-r from-accent to-accent-secondary opacity-100'
                          : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div
              id="seo-pillar-panel"
              role="tabpanel"
              aria-labelledby={`seo-tab-${activePillar.id}`}
              className="mt-8 sm:mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 lg:items-start"
            >
              <div className="min-w-0 lg:col-span-6 space-y-5">
                <h3 className="font-display text-xl sm:text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
                  {activePillar.heading}
                </h3>
                <p className="max-w-[56ch] text-[15px] leading-[1.68] text-ink-muted">
                  {activePillar.description}
                </p>
                <ul className="space-y-3 pt-2">
                  {activePillar.points.map((point) => (
                    <li
                      key={point}
                      className="border-t hairline pt-3 text-sm leading-[1.62] text-ink-soft"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* min-w-0 guarantees <pre> scrolls internally instead of expanding grid track */}
              <div className="min-w-0 lg:col-span-6">
                <div className="w-full overflow-hidden rounded-sm border hairline bg-canvas">
                  <div className="flex items-center justify-between gap-4 border-b hairline px-4 sm:px-5 py-3">
                    <span className="truncate text-xs text-ink-muted">
                      {activePillar.codeLabel}
                    </span>
                    <span className="font-mono text-[11px] text-ink-quiet shrink-0">
                      {content.seoAeo.referenceLabel}
                    </span>
                  </div>
                  <pre className="w-full overflow-x-auto p-4 sm:p-5 md:p-6 font-mono text-[12px] sm:text-[12.5px] leading-[1.7] text-code-ink">
                    <code>{activePillar.codeSnippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Accessible FAQ accordion mirrored in JSON-LD */}
        {showFaq && (
          <Reveal delayMs={120}>
            <div className="mt-16 sm:mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 lg:col-span-4">
                <h3 className="font-display text-xl md:text-2xl font-semibold tracking-[-0.02em] text-ink">
                  {content.seoAeo.faqHeading}
                </h3>
                <p className="mt-3 max-w-[36ch] text-sm leading-[1.65] text-ink-muted">
                  {content.seoAeo.faqIntro}
                </p>
                <AppLink
                  href={getContactPath('seo')}
                  className="mt-6 inline-flex min-h-[42px] items-center border-b border-ink/28 pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {content.seoAeo.faqCtaLabel}
                </AppLink>
              </div>

              <div className="min-w-0 lg:col-span-8 border-t hairline">
                {content.seoAeo.faqItems.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx} className="border-b hairline">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${idx}`}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-5 py-5 sm:py-6 text-left transition-colors hover:text-ink"
                      >
                        <span className="font-display text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.35] tracking-[-0.015em] text-ink">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-accent' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div
                          id={`faq-panel-${idx}`}
                          className="pb-6 pr-4 sm:pr-8 text-[14.5px] sm:text-[15px] leading-[1.68] text-ink-muted"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
