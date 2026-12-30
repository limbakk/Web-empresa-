import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import {
  CONSENT_SCHEMA_VERSION,
  CONSENT_STORAGE_KEY,
  type ConsentCategoryId,
  type ConsentState,
  DEFAULT_CONSENT_STATE,
  HAS_NON_ESSENTIAL_SERVICES,
} from '../data/consentConfig';

interface StoredConsentRecord {
  version: number;
  updatedAt: string;
  choices: ConsentState;
}

interface CookieConsentContextValue {
  hasNonEssentialServices: boolean;
  consent: ConsentState;
  hasDecision: boolean;
  shouldShowBanner: boolean;
  isPreferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: () => void;
  rejectAll: () => void;
  savePreferences: (next: Omit<ConsentState, 'necessary'>) => void;
  isCategoryAllowed: (category: ConsentCategoryId) => boolean;
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

function readStoredConsent(): StoredConsentRecord | null {
  if (!HAS_NON_ESSENTIAL_SERVICES || typeof window === 'undefined') {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredConsentRecord>;
    if (
      parsed.version !== CONSENT_SCHEMA_VERSION ||
      !parsed.choices ||
      typeof parsed.choices.preferences !== 'boolean' ||
      typeof parsed.choices.analytics !== 'boolean' ||
      typeof parsed.choices.marketing !== 'boolean'
    ) {
      return null;
    }
    return {
      version: parsed.version,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
      choices: {
        necessary: true,
        preferences: parsed.choices.preferences,
        analytics: parsed.choices.analytics,
        marketing: parsed.choices.marketing,
      },
    };
  } catch {
    return null;
  }
}

function persistConsent(choices: ConsentState) {
  if (!HAS_NON_ESSENTIAL_SERVICES || typeof window === 'undefined') {
    return;
  }
  try {
    const record: StoredConsentRecord = {
      version: CONSENT_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      choices,
    };
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore restricted storage contexts without failing UI.
  }
}

export function CookieConsentProvider({children}: {children: ReactNode}) {
  const initialRecord = useMemo(() => readStoredConsent(), []);
  const [consent, setConsent] = useState<ConsentState>(
    initialRecord?.choices ?? DEFAULT_CONSENT_STATE,
  );
  const [hasDecision, setHasDecision] = useState<boolean>(Boolean(initialRecord));
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  const openPreferences = useCallback(() => setIsPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setIsPreferencesOpen(false), []);

  const commitChoices = useCallback((choices: ConsentState) => {
    setConsent(choices);
    setHasDecision(true);
    persistConsent(choices);
  }, []);

  const acceptAll = useCallback(() => {
    commitChoices({
      necessary: true,
      preferences: true,
      analytics: true,
      marketing: true,
    });
  }, [commitChoices]);

  const rejectAll = useCallback(() => {
    commitChoices({
      necessary: true,
      preferences: false,
      analytics: false,
      marketing: false,
    });
  }, [commitChoices]);

  const savePreferences = useCallback(
    (next: Omit<ConsentState, 'necessary'>) => {
      commitChoices({
        necessary: true,
        preferences: next.preferences,
        analytics: next.analytics,
        marketing: next.marketing,
      });
    },
    [commitChoices],
  );

  const isCategoryAllowed = useCallback(
    (category: ConsentCategoryId): boolean => {
      if (category === 'necessary') return true;
      if (!HAS_NON_ESSENTIAL_SERVICES || !hasDecision) return false;
      return consent[category];
    },
    [consent, hasDecision],
  );

  const shouldShowBanner = HAS_NON_ESSENTIAL_SERVICES && !hasDecision && !isPreferencesOpen;

  const value = useMemo<CookieConsentContextValue>(
    () => ({
      hasNonEssentialServices: HAS_NON_ESSENTIAL_SERVICES,
      consent,
      hasDecision,
      shouldShowBanner,
      isPreferencesOpen,
      openPreferences,
      closePreferences,
      acceptAll,
      rejectAll,
      savePreferences,
      isCategoryAllowed,
    }),
    [
      consent,
      hasDecision,
      shouldShowBanner,
      isPreferencesOpen,
      openPreferences,
      closePreferences,
      acceptAll,
      rejectAll,
      savePreferences,
      isCategoryAllowed,
    ],
  );

  return (
    <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>
  );
}

export function useCookieConsent(): CookieConsentContextValue {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error('useCookieConsent must be used within a CookieConsentProvider');
  }
  return ctx;
}
