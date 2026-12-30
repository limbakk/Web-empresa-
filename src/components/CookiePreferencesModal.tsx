import {Info, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {useCookieConsent} from '../context/CookieConsentContext';
import {useLanguage} from '../context/LanguageContext';
import {
  type ConsentCategoryId,
  getServicesByCategory,
} from '../data/consentConfig';
import {LEGAL_UI_COPY} from '../data/legalData';
import {useDialogFocusTrap} from '../hooks/useDialogFocusTrap';
import {AppLink} from './AppLink';

const CATEGORY_ORDER: ConsentCategoryId[] = [
  'necessary',
  'preferences',
  'analytics',
  'marketing',
];

export function CookiePreferencesModal() {
  const {locale, getPath} = useLanguage();
  const {
    hasNonEssentialServices,
    consent,
    shouldShowBanner,
    isPreferencesOpen,
    openPreferences,
    closePreferences,
    acceptAll,
    rejectAll,
    savePreferences,
  } = useCookieConsent();

  const copy = LEGAL_UI_COPY[locale].consentManager;
  const dialogPanelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [draft, setDraft] = useState({
    preferences: consent.preferences,
    analytics: consent.analytics,
    marketing: consent.marketing,
  });
  const [feedback, setFeedback] = useState<string>('');

  useEffect(() => {
    if (isPreferencesOpen) {
      setDraft({
        preferences: consent.preferences,
        analytics: consent.analytics,
        marketing: consent.marketing,
      });
      setFeedback('');
    }
  }, [isPreferencesOpen, consent]);

  useDialogFocusTrap({
    isOpen: isPreferencesOpen,
    containerRef: dialogPanelRef,
    initialFocusRef: closeButtonRef,
    onClose: closePreferences,
  });

  const handleSave = () => {
    savePreferences(draft);
    setFeedback(copy.savedFeedback);
  };

  const handleAcceptAll = () => {
    acceptAll();
    setFeedback(copy.acceptedFeedback);
  };

  const handleRejectAll = () => {
    rejectAll();
    setFeedback(copy.rejectedFeedback);
  };

  return (
    <>
      {/* Bottom consent banner: renders ONLY when non-essential services exist and no choice is recorded */}
      {shouldShowBanner && (
        <aside
          aria-label={copy.bannerTitle}
          className="fixed inset-x-0 bottom-0 z-40 border-t hairline-strong bg-surface/96 backdrop-blur-md"
        >
          <div className="mx-auto max-w-[1380px] px-5 py-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-1.5">
                <p className="text-xs font-medium text-ink-muted">{copy.bannerEyebrow}</p>
                <p className="text-sm font-medium text-ink">{copy.bannerTitle}</p>
                <p className="text-xs leading-[1.6] text-ink-muted">
                  {copy.bannerBody}{' '}
                  <AppLink
                    href={getPath('cookiePolicy')}
                    className="text-ink-soft underline decoration-ink/28 underline-offset-4 hover:text-accent"
                  >
                    {copy.policyLinkLabel}
                  </AppLink>
                </p>
              </div>

              {/* Equal-prominence accept, reject, and configure controls */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:shrink-0">
                <button
                  type="button"
                  onClick={rejectAll}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border hairline-strong bg-canvas px-4 py-2.5 text-xs font-medium text-ink whitespace-nowrap transition-colors hover:border-ink/40"
                >
                  {copy.rejectAllLabel}
                </button>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border hairline-strong bg-canvas px-4 py-2.5 text-xs font-medium text-ink whitespace-nowrap transition-colors hover:border-ink/40"
                >
                  {copy.configureLabel}
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border hairline-strong bg-canvas px-4 py-2.5 text-xs font-medium text-ink whitespace-nowrap transition-colors hover:border-ink/40"
                >
                  {copy.acceptAllLabel}
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Accessible preferences / audit dialog */}
      {isPreferencesOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-preferences-title"
        >
          <button
            type="button"
            aria-label={copy.modalCloseBackdropLabel}
            onClick={closePreferences}
            className="absolute inset-0 bg-canvas/80 backdrop-blur-sm"
          />

          <div
            ref={dialogPanelRef}
            className="relative z-10 max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-sm border hairline-strong bg-surface p-6 sm:p-8 text-ink shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b hairline pb-5">
              <div className="min-w-0">
                <p className="text-xs text-ink-quiet">{copy.modalEyebrow}</p>
                <h2
                  id="cookie-preferences-title"
                  className="mt-1.5 font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] break-words"
                >
                  {copy.modalTitle}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closePreferences}
                aria-label={copy.modalCloseLabel}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border hairline text-ink-muted transition-colors hover:border-ink/40 hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {!hasNonEssentialServices ? (
              <div className="mt-6 rounded-sm border border-note/28 bg-note/[0.06] p-4 sm:p-5 space-y-2">
                <p className="flex items-center gap-2 text-sm font-medium text-note">
                  <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{copy.inactiveNoticeTitle}</span>
                </p>
                <p className="text-xs leading-[1.65] text-ink-soft">{copy.inactiveNoticeBody}</p>
              </div>
            ) : (
              <p className="mt-6 text-xs leading-[1.65] text-ink-muted">{copy.activeNoticeBody}</p>
            )}

            {/* Category breakdown */}
            <div className="mt-6 divide-y hairline border-y hairline">
              {CATEGORY_ORDER.map((category) => {
                const catCopy = copy.categoryCopy[category];
                const isNecessary = category === 'necessary';
                const services = isNecessary ? [] : getServicesByCategory(category);
                const enabled = isNecessary ? true : draft[category];
                const interactive = !isNecessary && hasNonEssentialServices && services.length > 0;

                return (
                  <div key={category} className="py-4 sm:py-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 space-y-1 pr-2">
                      <h3 className="text-sm font-medium text-ink">{catCopy.title}</h3>
                      <p className="text-xs leading-[1.6] text-ink-muted">{catCopy.description}</p>
                      {!isNecessary && (
                        <p className="font-mono text-[11px] text-ink-quiet">
                          {services.length > 0
                            ? services.map((s) => `${s.name} (${s.provider})`).join(' · ')
                            : copy.noServicesLabel}
                        </p>
                      )}
                    </div>

                    <div className="shrink-0 sm:pt-0.5">
                      {isNecessary ? (
                        <span className="inline-flex text-xs font-medium text-accent">
                          {copy.alwaysActiveLabel}
                        </span>
                      ) : interactive ? (
                        <button
                          type="button"
                          role="switch"
                          aria-checked={enabled}
                          aria-label={catCopy.title}
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              [category]: !prev[category],
                            }))
                          }
                          className={`inline-flex min-h-[38px] min-w-[104px] items-center justify-center rounded-sm border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                            enabled
                              ? 'border-accent bg-accent/15 text-ink'
                              : 'hairline-strong bg-canvas text-ink-muted hover:border-ink/35 hover:text-ink'
                          }`}
                        >
                          {enabled ? copy.toggleOnLabel : copy.toggleOffLabel}
                        </button>
                      ) : (
                        <span className="inline-flex text-xs text-ink-quiet">{copy.toggleOffLabel}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {!hasNonEssentialServices && (
              <div className="mt-6">
                <h3 className="text-xs font-medium text-ink-soft">{copy.auditSummaryHeading}</h3>
                <dl className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4 border-t hairline pt-4">
                  {copy.auditSummaryItems.map((item) => (
                    <div key={item.label} className="min-w-0">
                      <dt className="text-[11px] text-ink-quiet">{item.label}</dt>
                      <dd className="mt-1 font-mono text-xs text-ink tabular-nums break-words">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {feedback && (
              <p role="status" aria-live="polite" className="mt-5 text-xs font-medium text-accent">
                {feedback}
              </p>
            )}

            <div className="mt-7 flex flex-col gap-3 border-t hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
              <AppLink
                href={getPath('cookiePolicy')}
                onClick={closePreferences}
                className="text-xs text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent"
              >
                {copy.policyLinkLabel}
              </AppLink>

              {hasNonEssentialServices ? (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={handleRejectAll}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-sm border hairline-strong bg-canvas px-4 py-2 text-xs font-medium text-ink whitespace-nowrap transition-colors hover:border-ink/40"
                  >
                    {copy.rejectAllLabel}
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-sm border hairline-strong bg-canvas px-4 py-2 text-xs font-medium text-ink whitespace-nowrap transition-colors hover:border-ink/40"
                  >
                    {copy.saveSelectionLabel}
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-sm border hairline-strong bg-canvas px-4 py-2 text-xs font-medium text-ink whitespace-nowrap transition-colors hover:border-ink/40"
                  >
                    {copy.acceptAllLabel}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={closePreferences}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-sm bg-cta-bg px-5 py-2 text-xs font-medium text-cta-text whitespace-nowrap transition-colors hover:bg-cta-hover"
                >
                  {copy.closeLabel}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
