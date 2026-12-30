import {Check, ChevronDown} from 'lucide-react';
import {type KeyboardEvent, useEffect, useId, useRef, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {THEME_LIST, type ThemeId} from '../data/themes';

interface ThemeSelectorProps {
  /** Opens popover upward (useful inside bottom utility row of mobile navigation). */
  placement?: 'down' | 'up';
  className?: string;
}

export function ThemeSelector({placement = 'down', className = ''}: ThemeSelectorProps) {
  const {locale} = useLanguage();
  const {theme, themeMeta, setTheme} = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuId = useId();

  const label = locale === 'es-ES' ? 'Tema' : 'Theme';
  const ariaLabel =
    locale === 'es-ES'
      ? `Seleccionar tema visual. Actual: ${themeMeta.label[locale]}`
      : `Select visual theme. Current: ${themeMeta.label[locale]}`;
  const listboxLabel = locale === 'es-ES' ? 'Temas visuales' : 'Visual themes';

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const focusOption = (index: number) => {
    window.requestAnimationFrame(() => {
      optionRefs.current[index]?.focus();
    });
  };

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const activeIdx = Math.max(
          0,
          THEME_LIST.findIndex((item) => item.id === theme),
        );
        focusOption(activeIdx);
      }
      return next;
    });
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
      const activeIdx = Math.max(
        0,
        THEME_LIST.findIndex((item) => item.id === theme),
      );
      focusOption(activeIdx);
    }
  };

  const handleOptionKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      optionRefs.current[(index + 1) % THEME_LIST.length]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      optionRefs.current[(index - 1 + THEME_LIST.length) % THEME_LIST.length]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      optionRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      optionRefs.current[THEME_LIST.length - 1]?.focus();
    }
  };

  const handleSelect = (nextId: ThemeId) => {
    setTheme(nextId);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={containerRef} className={`relative inline-flex ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={ariaLabel}
        onClick={handleToggle}
        onKeyDown={handleTriggerKeyDown}
        className="inline-flex min-h-[40px] lg:min-h-[34px] items-center gap-2 rounded-sm border hairline bg-surface/65 px-2.5 py-1.5 text-xs font-medium text-ink-soft whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-ink/30 hover:text-ink"
      >
        <span
          aria-hidden="true"
          className="inline-flex h-3 w-3 shrink-0 items-center justify-center overflow-hidden rounded-[2px] border border-ink/25"
          style={{
            background: `linear-gradient(135deg, ${themeMeta.swatches[0]} 50%, ${themeMeta.swatches[2]} 50%)`,
          }}
        />
        <span>{label}</span>
        <ChevronDown
          className={`h-3 w-3 text-ink-muted transition-transform duration-200 ${
            open ? 'rotate-180 text-accent' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="listbox"
          aria-label={listboxLabel}
          className={`absolute z-50 w-[212px] rounded-sm border hairline-strong bg-surface p-1.5 shadow-2xl ${
            placement === 'up' ? 'bottom-full left-0 mb-2' : 'right-0 top-full mt-2'
          }`}
        >
          {THEME_LIST.map((item, idx) => {
            const isSelected = item.id === theme;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  optionRefs.current[idx] = el;
                }}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(item.id)}
                onKeyDown={(event) => handleOptionKeyDown(event, idx)}
                className={`flex min-h-[40px] lg:min-h-[36px] w-full items-center justify-between gap-2.5 rounded-[2px] px-2.5 py-1.5 text-left text-xs transition-colors ${
                  isSelected
                    ? 'bg-accent/14 font-medium text-ink'
                    : 'text-ink-soft hover:bg-ink/[0.06] hover:text-ink'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-3.5 w-3.5 shrink-0 overflow-hidden rounded-[2px] border border-ink/25"
                    style={{
                      background: `linear-gradient(135deg, ${item.swatches[0]} 0%, ${item.swatches[0]} 45%, ${item.swatches[1]} 45%, ${item.swatches[1]} 70%, ${item.swatches[2]} 70%, ${item.swatches[2]} 100%)`,
                    }}
                  />
                  <span className="truncate">{item.label[locale]}</span>
                </span>
                {isSelected && (
                  <Check className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
