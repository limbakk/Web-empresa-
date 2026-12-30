import {useId} from 'react';

interface SceneApertureProps {
  /** Active capability index (0..3) gently shifts the optical geometry. */
  activeIndex: number;
  className?: string;
}

/**
 * Lightweight inline SVG architectural aperture echoing the hero's optical sculpture.
 * Shifts smoothly via GPU-only transforms when the visitor hovers, focuses, or selects
 * a service row—zero dependencies, fully theme-native across all five themes.
 */
export function SceneAperture({activeIndex, className = ''}: SceneApertureProps) {
  const uid = useId().replace(/:/g, '');
  const coreId = `aperture-core-${uid}`;
  const ringId = `aperture-ring-${uid}`;

  const rotationOuter = activeIndex * 24 - 14;
  const rotationInner = -activeIndex * 36 + 18;
  const scaleCore = 0.94 + (activeIndex % 2) * 0.09;

  return (
    <div
      aria-hidden="true"
      className={`aperture-stage relative w-full max-w-[260px] aspect-square select-none pointer-events-none ${className}`}
    >
      <div className="ambient-glow-primary absolute inset-4 rounded-full opacity-50" />
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="relative z-10 h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id={coreId} cx="42%" cy="38%" r="58%">
            <stop offset="0%" stopColor="var(--theme-ink)" stopOpacity="0.22" />
            <stop offset="40%" stopColor="var(--theme-accent)" stopOpacity="0.24" />
            <stop offset="78%" stopColor="var(--theme-accent-secondary)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="var(--theme-canvas)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={ringId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--theme-accent)" stopOpacity="0.65" />
            <stop offset="50%" stopColor="var(--theme-ink)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--theme-accent-secondary)" stopOpacity="0.48" />
          </linearGradient>
        </defs>

        {/* Outer precision guide ring */}
        <g
          className="aperture-layer"
          style={{
            transform: `rotate(${rotationOuter}deg)`,
            transformOrigin: '120px 120px',
          }}
        >
          <circle
            cx="120"
            cy="120"
            r="102"
            stroke="var(--theme-hairline-strong)"
            strokeWidth="0.9"
            strokeDasharray="3 7"
          />
          <ellipse
            cx="120"
            cy="120"
            rx="102"
            ry="44"
            stroke={`url(#${ringId})`}
            strokeWidth="1"
          />
        </g>

        {/* Mid sculptural meridian */}
        <g
          className="aperture-layer"
          style={{
            transform: `rotate(${rotationInner}deg)`,
            transformOrigin: '120px 120px',
          }}
        >
          <ellipse
            cx="120"
            cy="120"
            rx="82"
            ry="32"
            stroke="var(--theme-accent)"
            strokeOpacity="0.45"
            strokeWidth="0.9"
            transform="rotate(42 120 120)"
          />
          <ellipse
            cx="120"
            cy="120"
            rx="66"
            ry="50"
            stroke="var(--theme-ink)"
            strokeOpacity="0.16"
            strokeWidth="0.8"
          />
        </g>

        {/* Luminous focal core */}
        <g
          className="aperture-layer"
          style={{
            transform: `scale(${scaleCore})`,
            transformOrigin: '120px 120px',
          }}
        >
          <circle cx="120" cy="120" r="46" fill={`url(#${coreId})`} />
          <circle
            cx="120"
            cy="120"
            r="26"
            stroke={`url(#${ringId})`}
            strokeWidth="1"
          />
          <circle
            cx="120"
            cy="120"
            r="4.5"
            fill="var(--theme-accent)"
            fillOpacity="0.78"
          />
        </g>
      </svg>
    </div>
  );
}
