import {ImageOff, Monitor, Smartphone} from 'lucide-react';
import {useState} from 'react';
import {type PortfolioMediaItem} from '../data/projectsData';

interface ProjectMediaFrameProps {
  media: PortfolioMediaItem;
  fallbackTitle: string;
  fallbackTone: string;
  /** When true, uses `object-contain` so real screenshots are never cropped. */
  preserveFullFrame?: boolean;
  /** Custom sizes hint for responsive srcset loading. */
  sizes?: string;
  /** Compact variant for drawer mobile frame or small cards. */
  compact?: boolean;
  className?: string;
  placeholderLabel?: string;
  /** Technical replacement spec shown inside detail drawers only, keeping overview cards clean. */
  showSpec?: boolean;
}

export function ProjectMediaFrame({
  media,
  fallbackTitle,
  fallbackTone,
  preserveFullFrame = false,
  sizes = '(max-width: 767px) calc(100vw - 40px), (max-width: 1380px) calc(50vw - 64px), 620px',
  compact = false,
  className = '',
  placeholderLabel,
  showSpec = false,
}: ProjectMediaFrameProps) {
  const [failed, setFailed] = useState(false);

  const showPlaceholder = Boolean(media.isPlaceholder || !media.src || failed);

  if (showPlaceholder) {
    const DeviceIcon =
      media.device === 'mobile' ? Smartphone : media.device === 'desktop' ? Monitor : ImageOff;

    return (
      <div
        role="img"
        aria-label={media.alt}
        className={`relative flex h-full w-full flex-col justify-between ${fallbackTone} ${
          compact ? 'p-4' : 'p-5 sm:p-6'
        } ${className}`}
      >
        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
          <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
            <DeviceIcon className="h-3.5 w-3.5 shrink-0 text-ink-quiet" aria-hidden="true" />
            <span className="truncate">{placeholderLabel ?? media.caption}</span>
          </span>
        </div>

        <div className="my-auto py-4">
          <p
            className={`font-display font-medium tracking-[-0.018em] text-ink/88 ${
              compact ? 'text-sm leading-[1.35]' : 'text-lg sm:text-xl leading-[1.25]'
            }`}
          >
            {fallbackTitle}
          </p>
          {showSpec && media.placeholderSpec && (
            <p className="mt-2 font-mono text-[11px] text-note/90">
              [{media.placeholderSpec}]
            </p>
          )}
        </div>

        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-ink/16 via-ink/6 to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="media-paper-frame h-full w-full transition-colors duration-200">
      <img
        src={media.src}
        srcSet={media.srcSet}
        sizes={sizes}
        width={media.width}
        height={media.height}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full ${
          preserveFullFrame ? 'object-contain bg-canvas-soft' : 'object-cover'
        } transition-transform duration-700 ease-out group-hover:scale-[1.02] ${className}`}
      />
    </div>
  );
}
