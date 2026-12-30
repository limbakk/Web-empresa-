import {type Locale} from './routes';

/**
 * WhatsApp contact configuration.
 *
 * IMPORTANT: No real phone number is configured yet. Replace
 * WHATSAPP_NUMBER_PLACEHOLDER with the verified E.164 digits (country code +
 * phone number, digits only, no "+" or spaces) OR set VITE_WHATSAPP_NUMBER in
 * the environment before enabling direct external WhatsApp links.
 */
export const WHATSAPP_NUMBER_PLACEHOLDER = '[WHATSAPP_NUMBER]';

const ENV_WHATSAPP_NUMBER =
  typeof import.meta !== 'undefined' && import.meta.env
    ? String(import.meta.env.VITE_WHATSAPP_NUMBER ?? '').trim()
    : '';

export const WHATSAPP_CONFIG = {
  /** Raw configured value (empty/placeholder until verified digits are supplied). */
  rawNumber: ENV_WHATSAPP_NUMBER || WHATSAPP_NUMBER_PLACEHOLDER,
  /** Localized prefilled opening message once a real WhatsApp number is configured. */
  defaultMessage: {
    'es-ES': 'Hola, me gustaría consultar información sobre un proyecto web o digital.',
    en: 'Hello, I would like to ask about a web or digital project.',
  } satisfies Record<Locale, string>,
  /** Localized accessible labels (never expose placeholder tokens to visitors). */
  ariaLabel: {
    configured: {
      'es-ES': 'Contactar por WhatsApp (se abre en una nueva pestaña)',
      en: 'Contact via WhatsApp (opens in a new tab)',
    },
    fallbackToContact: {
      'es-ES': 'WhatsApp — ir a la página de contacto',
      en: 'WhatsApp — go to the contact page',
    },
  } satisfies Record<'configured' | 'fallbackToContact', Record<Locale, string>>,
  /** Concise navigation label requested across mobile drawer and contact section. */
  label: 'WhatsApp',
  /** Direct action label shown in the Contact section once a real number is set. */
  contactActionLabel: {
    'es-ES': 'Escribir por WhatsApp',
    en: 'Message on WhatsApp',
  } satisfies Record<Locale, string>,
  /** Honest helper text displayed while awaiting a verified WhatsApp number. */
  pendingHint: {
    'es-ES': 'Enlace directo pendiente de configurar con un número de WhatsApp verificado.',
    en: 'Direct link pending configuration with a verified WhatsApp number.',
  } satisfies Record<Locale, string>,
} as const;

/**
 * Normalizes a phone string into E.164 digits only when it represents a real
 * configured number. Rejects placeholder tokens such as "[WHATSAPP_NUMBER]".
 */
function sanitizeConfiguredDigits(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || trimmed.includes('[') || trimmed.includes(']')) {
    return null;
  }
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    return null;
  }
  return digits;
}

export const WHATSAPP_IS_CONFIGURED =
  sanitizeConfiguredDigits(WHATSAPP_CONFIG.rawNumber) !== null;

/**
 * Returns a valid wa.me URL only when a real WhatsApp phone number has been
 * configured. Returns null while waiting for verified contact details so the
 * UI never renders broken or invented wa.me links.
 */
export function getWhatsAppUrl(locale: Locale): string | null {
  const digits = sanitizeConfiguredDigits(WHATSAPP_CONFIG.rawNumber);
  if (!digits) return null;
  const text = encodeURIComponent(WHATSAPP_CONFIG.defaultMessage[locale]);
  return `https://wa.me/${digits}?text=${text}`;
}
