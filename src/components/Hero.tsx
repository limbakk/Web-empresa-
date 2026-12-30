import {ArrowDown, ArrowRight} from 'lucide-react';
import {Fragment, useEffect, useRef, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {useReducedMotion} from '../hooks/useReducedMotion';
import {AppLink} from './AppLink';
import {LightFieldCanvas} from './LightFieldCanvas';

// Run staggered hero arrival only on initial page load.
// On subsequent SPA navigations back to Home, render hero content immediately at
// opacity: 1 and final geometry so there is zero delayed post-transition slide-in.
let hasPlayedInitialHeroEnter = false;

export function Hero() {
  const {content, getPath} = useLanguage();
  const reducedMotion = useReducedMotion();
  const [playEntrance] = useState(() => {
    if (hasPlayedInitialHeroEnter) return false;
    hasPlayedInitialHeroEnter = true;
    return true;
  });

  // Direct DOM refs eliminate per-frame React re-renders during desktop wheel/trackpad scroll
  const glowLayerRef = useRef<HTMLDivElement>(null);
  const contentLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glowEl = glowLayerRef.current;
    const contentEl = contentLayerRef.current;
    if (!glowEl && !contentEl) return;

    if (reducedMotion) {
      if (glowEl) glowEl.style.transform = '';
      if (contentEl) {
        contentEl.style.transform = '';
        contentEl.style.opacity = '';
      }
      return;
    }

    let rafId = 0;
    const applyParallax = () => {
      rafId = 0;
      const y = window.scrollY;
      // Stop updating once hero is completely scrolled out of view
      if (y > window.innerHeight * 1.15) return;
      const clamped = Math.min(Math.max(y, 0), 900);
      if (glowEl) {
        glowEl.style.transform = `translate3d(0, ${(clamped * -0.055).toFixed(1)}px, 0)`;
      }
      if (contentEl) {
        const shift = Math.min(clamped * 0.15, 82);
        const opacity = Math.max(0.2, 1 - clamped / 620);
        contentEl.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        contentEl.style.opacity = opacity.toFixed(3);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(applyParallax);
    };

    applyParallax();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <section
      id="top"
      aria-label={content.a11y.heroAriaLabel}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-canvas"
    >
      {/* Layer 1: Zero-blur theme-native atmospheric washes (compositor-cheap) */}
      <div
        ref={glowLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="ambient-drift-a ambient-glow-primary absolute -top-1/4 right-[-10%] h-[92vh] w-[74vw] rounded-full opacity-95" />
        <div className="ambient-drift-b ambient-glow-secondary absolute bottom-[-22%] left-[14%] h-[82vh] w-[68vw] rounded-full opacity-85" />
      </div>

      {/* Layer 2: Living sculptural protagonist canvas (reads scrollY directly with zero React state) */}
      <div className="pointer-events-none absolute inset-0">
        <LightFieldCanvas />
      </div>

      {/* Layer 3: Subtle tactile architectural grain */}
      <div
        aria-hidden="true"
        className="cinema-grain pointer-events-none absolute inset-0 opacity-50"
      />

      {/* Layer 4: Measured horizon fade anchoring scene into the next chapter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:h-48 bg-gradient-to-t from-canvas via-canvas/70 to-transparent"
      />

      {/* Spacer for fixed top bar */}
      <div className="h-16 md:h-24 shrink-0" aria-hidden="true" />

      {/* Main focal proposition — choreographed GPU entrance */}
      <div
        ref={contentLayerRef}
        className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 py-8 sm:py-12 md:py-20"
      >
        <div className="max-w-3xl xl:max-w-[52rem]">
          <p className={`${playEntrance ? 'hero-enter hero-delay-1 ' : ''}mb-5 md:mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-[13px] font-medium tracking-[0.025em] text-ink-soft/90`}>
            <span>{content.hero.kickerRole}</span>
            <span aria-hidden="true" className="text-accent">
              ·
            </span>
            <span className="text-ink-muted">{content.brand.serviceArea}</span>
          </p>

          <h1 className={`${playEntrance ? 'hero-enter hero-delay-2 ' : ''}font-display text-[clamp(2.25rem,5.2vw,4.9rem)] font-semibold leading-[1.06] md:leading-[1.03] tracking-[-0.035em] text-ink`}>
            {content.hero.headline}
          </h1>

          <p className={`${playEntrance ? 'hero-enter hero-delay-3 ' : ''}mt-6 md:mt-8 max-w-[52ch] text-[15.5px] sm:text-[16.5px] md:text-[18px] leading-[1.66] text-ink-muted`}>
            {content.hero.supporting}
          </p>

          <div className={`${playEntrance ? 'hero-enter hero-delay-4 ' : ''}mt-9 md:mt-12 flex flex-wrap items-center gap-x-8 gap-y-3`}>
            <AppLink
              href={getPath('contact')}
              className="living-btn group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-cta-bg px-7 py-3.5 text-sm font-medium text-cta-text whitespace-nowrap hover:bg-cta-hover"
            >
              <span>{content.hero.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </AppLink>

            <AppLink
              href={getPath('services')}
              className="group inline-flex min-h-[44px] items-center gap-2 py-2 text-sm font-medium text-ink-soft whitespace-nowrap transition-colors duration-200 hover:text-ink"
            >
              <span className="border-b border-ink/25 pb-0.5 transition-colors group-hover:border-accent">
                {content.hero.secondaryCta}
              </span>
            </AppLink>
          </div>
        </div>
      </div>

      {/* Quiet bottom row: unboxed trust pillars + sculptural scroll cue */}
      <div className={`${playEntrance ? 'hero-enter hero-delay-4 ' : ''}relative z-10 mx-auto flex w-full max-w-[1380px] items-end justify-between gap-6 px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 pb-[max(1.75rem,env(safe-area-inset-bottom))] md:pb-10`}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-quiet">
          {content.hero.trustHighlights.map((item, idx) => (
            <Fragment key={item}>
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span>{item}</span>
            </Fragment>
          ))}
        </p>

        <a
          href="#services"
          className="group inline-flex min-h-[44px] items-center gap-3 text-xs font-medium text-ink-muted whitespace-nowrap shrink-0 transition-colors hover:text-ink ml-auto"
          aria-label={content.a11y.scrollToServices}
        >
          <span className="hidden sm:inline">{content.hero.scrollCue}</span>
          <span
            aria-hidden="true"
            className="scroll-cue-track relative inline-flex h-8 w-px overflow-hidden bg-ink/18"
          >
            <span className="scroll-cue-line absolute inset-x-0 top-0 h-1/2 bg-accent" />
          </span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5 sm:hidden"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
