import {type Locale} from './routes';

export type ConsentCategoryId = 'necessary' | 'preferences' | 'analytics' | 'marketing';

export interface RegisteredTrackingService {
  id: string;
  name: string;
  provider: string;
  category: Exclude<ConsentCategoryId, 'necessary'>;
  purpose: Record<Locale, string>;
  duration: Record<Locale, string>;
  storageType: 'cookie' | 'localStorage' | 'sessionStorage' | 'externalRequest';
}

/**
 * Real-time registry of non-essential cookies, storage keys, and tracking scripts.
 *
 * Keep this empty while no analytics, advertising, preference, or third-party tracking
 * technologies are installed. When a non-essential service is added in the future:
 *   1. Register it here.
 *   2. Gate its loader behind `useCookieConsent().isCategoryAllowed(service.category)`.
 *   3. Update the Cookie Policy draft and Privacy Policy draft before launch.
 *
 * While this array is empty, NO popup banner is shown and NO consent key is stored.
 */
export const REGISTERED_NON_ESSENTIAL_SERVICES: RegisteredTrackingService[] = [];

export const CONSENT_STORAGE_KEY = 'agency_cookie_consent_v1';
export const CONSENT_SCHEMA_VERSION = 1;

export interface ConsentState {
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  marketing: boolean;
}

export const DEFAULT_CONSENT_STATE: ConsentState = {
  necessary: true,
  preferences: false,
  analytics: false,
  marketing: false,
};

export const HAS_NON_ESSENTIAL_SERVICES = REGISTERED_NON_ESSENTIAL_SERVICES.length > 0;

export function getServicesByCategory(
  category: Exclude<ConsentCategoryId, 'necessary'>,
): RegisteredTrackingService[] {
  return REGISTERED_NON_ESSENTIAL_SERVICES.filter((service) => service.category === category);
}
