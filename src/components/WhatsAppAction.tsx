import {ArrowUpRight} from 'lucide-react';
import {useLanguage} from '../context/LanguageContext';
import {getWhatsAppUrl, WHATSAPP_CONFIG} from '../data/whatsapp';
import {AppLink} from './AppLink';

interface WhatsAppActionProps {
  variant: 'mobile' | 'contact';
  className?: string;
  onNavigate?: (targetHref: string) => void;
}

export function WhatsAppIcon({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.45L3.5 20.5l1.4-4.25a8.5 8.5 0 1 1 15.6-4.55Z" />
      <path d="M9.6 8.8c-.2-.45-.4-.46-.6-.47h-.5c-.18 0-.46.07-.7.33-.24.26-.92.9-.92 2.2s.94 2.55 1.07 2.72c.13.18 1.82 2.9 4.5 3.95 2.22.87 2.67.7 3.16.65.48-.05 1.56-.64 1.78-1.25.22-.62.22-1.14.15-1.25-.06-.12-.24-.18-.5-.32-.26-.13-1.56-.77-1.8-.86-.24-.09-.42-.13-.6.13-.17.27-.68.86-.83 1.04-.15.17-.31.2-.57.06-.26-.13-1.11-.41-2.12-1.3-.78-.7-1.31-1.56-1.46-1.83-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.16.17-.27.26-.44.09-.18.04-.33-.02-.46-.07-.13-.59-1.45-.82-1.98Z" />
    </svg>
  );
}

/**
 * Theme-aware WhatsApp contact action placed inside:
 * - `mobile`: the expandable mobile navigation drawer (#mobile-navigation)
 * - `contact`: the Contact section details block (src/components/ContactSection.tsx)
 *
 * Reuses the verified WhatsApp URL builder and icon. Never invents phone
 * numbers or renders broken wa.me links.
 */
export function WhatsAppAction({variant, className = '', onNavigate}: WhatsAppActionProps) {
  const {locale, getPath, routeId, isNotFound} = useLanguage();
  const isContactRoute = !isNotFound && routeId === 'contact';

  const externalUrl = getWhatsAppUrl(locale);
  const contactHref = getPath('contact');

  if (variant === 'contact') {
    const contactBtnStyles =
      'living-btn inline-flex min-h-[40px] items-center justify-center gap-2 rounded-sm border hairline-strong bg-surface/60 px-3.5 py-2 text-xs font-medium text-ink transition-colors duration-200 hover:border-accent/60 hover:bg-ink/[0.04] hover:text-accent';

    if (externalUrl) {
      return (
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={WHATSAPP_CONFIG.ariaLabel.configured[locale]}
          onClick={() => onNavigate?.(externalUrl)}
          className={`${contactBtnStyles} ${className}`}
        >
          <WhatsAppIcon className="h-3.5 w-3.5 text-accent" />
          <span>{WHATSAPP_CONFIG.contactActionLabel[locale]}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
        </a>
      );
    }

    return (
      <div className={`space-y-1.5 ${className}`}>
        <button
          type="button"
          disabled
          aria-disabled="true"
          data-whatsapp-placeholder="true"
          className="inline-flex min-h-[40px] cursor-not-allowed items-center justify-center gap-2 rounded-sm border hairline-strong bg-surface/40 px-3.5 py-2 text-xs font-medium text-ink-muted"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          <span>{WHATSAPP_CONFIG.contactActionLabel[locale]}</span>
        </button>
        <p className="text-xs leading-[1.5] text-ink-quiet">
          {WHATSAPP_CONFIG.pendingHint[locale]}
        </p>
      </div>
    );
  }

  const mobileStyles =
    'living-btn flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border hairline-strong bg-transparent px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent/60 hover:bg-ink/[0.04] hover:text-accent';

  if (externalUrl) {
    return (
      <a
        href={externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={WHATSAPP_CONFIG.ariaLabel.configured[locale]}
        onClick={() => onNavigate?.(externalUrl)}
        className={`${mobileStyles} ${className}`}
      >
        <WhatsAppIcon className="h-4 w-4 text-accent" />
        <span>{WHATSAPP_CONFIG.label}</span>
      </a>
    );
  }

  return (
    <AppLink
      href={contactHref}
      aria-label={WHATSAPP_CONFIG.ariaLabel.fallbackToContact[locale]}
      aria-current={isContactRoute ? 'page' : undefined}
      data-whatsapp-placeholder="true"
      onClick={() => onNavigate?.(contactHref)}
      className={`${mobileStyles} ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4" />
      <span>{WHATSAPP_CONFIG.label}</span>
    </AppLink>
  );
}
