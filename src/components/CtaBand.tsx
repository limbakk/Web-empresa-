import {ArrowRight} from 'lucide-react';
import {useLanguage} from '../context/LanguageContext';
import {type CategoryKey} from '../data/routes';
import {AppLink} from './AppLink';
import {Reveal} from './Reveal';

interface CtaBandProps {
  heading?: string;
  body?: string;
  primaryCtaLabel?: string;
  scope?: CategoryKey;
  secondaryHref?: string;
  secondaryLabel?: string;
  cinematic?: boolean;
}

export function CtaBand({
  heading,
  body,
  primaryCtaLabel,
  scope,
  secondaryHref,
  secondaryLabel,
  cinematic = false,
}: CtaBandProps) {
  const {pages, getPath, getContactPath} = useLanguage();

  return (
    <section
      className={`relative overflow-hidden bg-canvas ${
        cinematic ? 'py-28 sm:py-32 md:py-40' : 'border-t hairline py-20 sm:py-24 md:py-28'
      }`}
    >
      {cinematic && (
        <>
          <div aria-hidden="true" className="scene-horizon absolute inset-x-0 top-0" />
          <div
            aria-hidden="true"
            className="cinema-grain pointer-events-none absolute inset-0 opacity-45"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 280"
            preserveAspectRatio="none"
            className="cta-horizon-arc pointer-events-none absolute inset-x-0 bottom-0 h-[180px] sm:h-[220px] md:h-[260px] w-full"
          >
            <defs>
              <linearGradient id="cta-arc-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--theme-accent)" stopOpacity="0" />
                <stop offset="32%" stopColor="var(--theme-accent)" stopOpacity="0.45" />
                <stop offset="50%" stopColor="var(--theme-ink)" stopOpacity="0.42" />
                <stop offset="68%" stopColor="var(--theme-accent-secondary)" stopOpacity="0.4" />
                <stop offset="100%" stopColor="var(--theme-accent-secondary)" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="cta-arc-bloom" cx="50%" cy="100%" r="60%">
                <stop offset="0%" stopColor="var(--theme-accent)" stopOpacity="0.16" />
                <stop offset="55%" stopColor="var(--theme-accent-secondary)" stopOpacity="0.05" />
                <stop offset="100%" stopColor="var(--theme-canvas)" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              d="M -60 280 Q 720 40 1500 280 L 1500 280 L -60 280 Z"
              fill="url(#cta-arc-bloom)"
            />
            <path
              d="M -60 280 Q 720 40 1500 280"
              stroke="url(#cta-arc-stroke)"
              strokeWidth="1.2"
              fill="none"
            />
            <path
              d="M -60 280 Q 720 96 1500 280"
              stroke="url(#cta-arc-stroke)"
              strokeOpacity="0.45"
              strokeWidth="0.75"
              fill="none"
            />
          </svg>
        </>
      )}

      <div
        aria-hidden="true"
        className={`ambient-glow-cta pointer-events-none absolute -bottom-24 rounded-full ${
          cinematic
            ? 'left-1/2 -translate-x-1/2 h-[420px] w-[72vw] opacity-75'
            : 'left-1/4 h-[340px] w-[52vw] opacity-60'
        }`}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
        <Reveal>
          <div
            className={
              cinematic
                ? 'mx-auto flex max-w-3xl flex-col items-center text-center'
                : 'flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between'
            }
          >
            <div className={cinematic ? 'max-w-2xl' : 'max-w-2xl'}>
              <p className={`text-xs font-medium tracking-[0.03em] ${cinematic ? 'text-accent' : 'text-ink-muted'}`}>
                {pages.ctaBand.eyebrow}
              </p>
              <h2
                className={`mt-4 font-display font-semibold leading-[1.08] tracking-[-0.03em] text-ink ${
                  cinematic
                    ? 'text-[clamp(2rem,4.4vw,3.55rem)]'
                    : 'text-[clamp(1.75rem,3.2vw,2.75rem)]'
                }`}
              >
                {heading ?? pages.ctaBand.heading}
              </h2>
              <p
                className={`mt-5 text-[15px] md:text-[16.5px] leading-[1.68] text-ink-muted ${
                  cinematic ? 'mx-auto max-w-[52ch]' : 'max-w-[54ch]'
                }`}
              >
                {body ?? pages.ctaBand.body}
              </p>
            </div>

            <div
              className={`flex flex-wrap items-center gap-x-7 gap-y-3 shrink-0 ${
                cinematic ? 'mt-9 sm:mt-11 justify-center' : ''
              }`}
            >
              <AppLink
                href={getContactPath(scope)}
                className="living-btn group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-cta-bg px-7 py-3.5 text-sm font-medium text-cta-text whitespace-nowrap hover:bg-cta-hover"
              >
                <span>{primaryCtaLabel ?? pages.ctaBand.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </AppLink>

              <AppLink
                href={secondaryHref ?? getPath('process')}
                className="inline-flex min-h-[44px] items-center border-b border-ink/25 pb-0.5 text-sm font-medium text-ink-soft whitespace-nowrap transition-colors hover:border-accent hover:text-ink"
              >
                {secondaryLabel ?? pages.ctaBand.secondaryCta}
              </AppLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
