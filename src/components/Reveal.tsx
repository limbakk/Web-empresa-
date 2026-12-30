import {type ReactNode, useEffect, useLayoutEffect, useRef} from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

// Single shared IntersectionObserver across the entire page to minimize observer overhead on desktop/mobile
type RevealCallback = () => void;
const revealCallbacks = new WeakMap<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          if (!entry.isIntersecting) continue;
          const cb = revealCallbacks.get(entry.target);
          sharedObserver?.unobserve(entry.target);
          revealCallbacks.delete(entry.target);
          cb?.();
        }
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -32px 0px',
      },
    );
  }
  return sharedObserver;
}

/**
 * Scroll reveal wrapper that mutates CSS classes directly in useLayoutEffect
 * instead of triggering a second synchronous React re-render inside flushSync
 * during immediate route swaps. Above-the-fold sections render immediately at final
 * geometry and opacity with zero observer overhead.
 */
export function Reveal({children, className = '', delayMs = 0}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const revealedRef = useRef(false);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      revealedRef.current = true;
      node.style.transitionDelay = '';
      node.classList.add('is-instant', 'is-visible');
      return;
    }

    const rect = node.getBoundingClientRect();
    const viewportH = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < viewportH * 1.05 && rect.bottom > 0) {
      revealedRef.current = true;
      node.style.transitionDelay = '';
      node.classList.add('is-instant', 'is-visible');
    } else if (delayMs > 0) {
      node.style.transitionDelay = `${delayMs}ms`;
    }
  }, [delayMs]);

  useEffect(() => {
    if (revealedRef.current) return;
    const node = ref.current;
    if (!node) return;

    const observer = getSharedObserver();
    if (!observer) {
      revealedRef.current = true;
      node.classList.add('is-visible');
      return;
    }

    revealCallbacks.set(node, () => {
      revealedRef.current = true;
      node.classList.add('is-visible');
    });
    observer.observe(node);

    return () => {
      observer.unobserve(node);
      revealCallbacks.delete(node);
    };
  }, []);

  return (
    <div ref={ref} className={`reveal-item ${className}`}>
      {children}
    </div>
  );
}
