import {ChevronLeft, ChevronRight} from 'lucide-react';
import {
  Children,
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {useReducedMotion} from '../hooks/useReducedMotion';

export type CarouselLayoutPreset =
  | 'single'
  | 'media'
  | 'card'
  | 'pricing'
  | 'wide';

interface HorizontalCarouselProps {
  children: ReactNode;
  ariaLabel: string;
  preset?: CarouselLayoutPreset;
  className?: string;
  /** Optional header element placed inline to the left of the desktop controls. */
  headerLeft?: ReactNode;
  /** Optional compact styling for drawers/modals. */
  compact?: boolean;
  /** Optional controlled slide reset key (e.g., when switching projectId or filter). */
  resetKey?: string | number;
  /** Always show pagination indicator even if slides fit on wide screens. */
  alwaysShowIndicator?: boolean;
}

const SLIDE_WIDTH_BY_PRESET: Record<CarouselLayoutPreset, string> = {
  single: 'w-full',
  media: 'w-[90%] sm:w-[82%] lg:w-full',
  card: 'w-[84%] sm:w-[46%] lg:w-[31.8%] xl:w-[31.9%]',
  pricing: 'w-[84%] sm:w-[46%] lg:w-[31.8%]',
  wide: 'w-[86%] sm:w-[68%] lg:w-[48.6%]',
};

export function HorizontalCarousel({
  children,
  ariaLabel,
  preset = 'card',
  className = '',
  headerLeft,
  compact = false,
  resetKey,
  alwaysShowIndicator = false,
}: HorizontalCarouselProps) {
  const {locale} = useLanguage();
  const reducedMotion = useReducedMotion();
  const trackId = useId();
  const trackRef = useRef<HTMLDivElement>(null);

  const items = Children.toArray(children);
  const count = items.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(count > 1);
  const [isOverflowing, setIsOverflowing] = useState(count > 1);

  const isEs = locale === 'es-ES';
  const prevLabel = isEs ? 'Anterior' : 'Previous';
  const nextLabel = isEs ? 'Siguiente' : 'Next';
  const slideLabel = (index: number) =>
    isEs ? `Ir al elemento ${index + 1} de ${count}` : `Go to item ${index + 1} of ${count}`;

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const overflowing = maxScroll > 4;
    setIsOverflowing(overflowing);
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft < maxScroll - 4);

    if (!overflowing) {
      setActiveIndex(0);
      return;
    }

    const slideNodes = Array.from(el.querySelectorAll<HTMLElement>('[data-carousel-slide]'));
    if (slideNodes.length === 0) return;

    const targetLeft = el.scrollLeft + 8;
    let closest = 0;
    let minDist = Number.POSITIVE_INFINITY;
    slideNodes.forEach((node, idx) => {
      const dist = Math.abs(node.offsetLeft - el.offsetLeft - targetLeft);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({left: 0, behavior: 'auto'});
    setActiveIndex(0);
    const raf = window.requestAnimationFrame(updateScrollState);
    return () => window.cancelAnimationFrame(raf);
  }, [resetKey, count, updateScrollState]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateScrollState();
    const onScroll = () => updateScrollState();
    el.addEventListener('scroll', onScroll, {passive: true});

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => updateScrollState());
      resizeObserver.observe(el);
    } else {
      window.addEventListener('resize', updateScrollState);
    }

    return () => {
      el.removeEventListener('scroll', onScroll);
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const el = trackRef.current;
      if (!el) return;
      const slideNodes = Array.from(
        el.querySelectorAll<HTMLElement>('[data-carousel-slide]'),
      );
      if (slideNodes.length === 0) return;
      const clamped = Math.max(0, Math.min(index, slideNodes.length - 1));
      const target = slideNodes[clamped];
      el.scrollTo({
        left: target.offsetLeft - el.offsetLeft,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(clamped);
    },
    [reducedMotion],
  );

  const handlePrev = () => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(240, el.clientWidth * 0.8);
    el.scrollBy({left: -step, behavior: reducedMotion ? 'auto' : 'smooth'});
  };

  const handleNext = () => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(240, el.clientWidth * 0.8);
    el.scrollBy({left: step, behavior: reducedMotion ? 'auto' : 'smooth'});
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!isOverflowing) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToSlide(activeIndex - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      scrollToSlide(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      scrollToSlide(count - 1);
    }
  };

  const showControls = count > 1 && isOverflowing;
  const showFooterIndicator = count > 1 && (isOverflowing || alwaysShowIndicator);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      className={`min-w-0 ${className}`}
    >
      {(headerLeft || showControls) && (
        <div
          className={`flex items-end justify-between gap-4 ${
            compact ? 'mb-3' : 'mb-6'
          }`}
        >
          <div className="min-w-0 flex-1">{headerLeft}</div>

          {showControls && (
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <span
                className="mr-1 font-mono text-[11px] text-ink-quiet tabular-nums"
                aria-live="polite"
              >
                {activeIndex + 1} / {count}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canScrollPrev}
                aria-label={prevLabel}
                aria-controls={trackId}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border hairline bg-surface text-ink transition-colors hover:border-ink/35 hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[var(--theme-hairline)] disabled:hover:bg-surface"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={!canScrollNext}
                aria-label={nextLabel}
                aria-controls={trackId}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border hairline bg-surface text-ink transition-colors hover:border-ink/35 hover:bg-surface-elevated disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[var(--theme-hairline)] disabled:hover:bg-surface"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Horizontal scroll-snap track (native touch swipe + keyboard focusable) */}
      <div
        id={trackId}
        ref={trackRef}
        tabIndex={showControls ? 0 : undefined}
        onKeyDown={handleKeyDown}
        className={`no-scrollbar flex items-stretch gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
          reducedMotion ? 'scroll-auto' : 'scroll-smooth'
        }`}
      >
        {items.map((child, idx) => (
          <div
            key={idx}
            data-carousel-slide=""
            className={`shrink-0 snap-start flex flex-col min-w-0 ${SLIDE_WIDTH_BY_PRESET[preset]}`}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Clear pagination indicators (tap-friendly on mobile, understated on desktop) */}
      {showFooterIndicator && (
        <div
          className={`flex items-center justify-between gap-4 ${
            compact ? 'mt-2.5' : 'mt-4'
          }`}
        >
          <div className="flex items-center gap-2" role="tablist" aria-label={ariaLabel}>
            {items.map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-current={isActive ? 'true' : undefined}
                  aria-label={slideLabel(idx)}
                  onClick={() => scrollToSlide(idx)}
                  className="group inline-flex h-6 min-w-[20px] items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span
                    className={`block h-1 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'w-6 bg-cta-bg'
                        : 'w-2 bg-ink/24 group-hover:bg-ink/50'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {showControls && (
            <div className="flex sm:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canScrollPrev}
                aria-label={prevLabel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border hairline bg-surface text-ink disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={!canScrollNext}
                aria-label={nextLabel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border hairline bg-surface text-ink disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
