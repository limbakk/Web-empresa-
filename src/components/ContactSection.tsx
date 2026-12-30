import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
} from 'lucide-react';
import {type FormEvent, useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {
  CATEGORY_KEYS,
  type CategoryKey,
  type ProjectStageKey,
  STAGE_KEYS,
} from '../data/agencyData';
import {LEGAL_UI_COPY} from '../data/legalData';
import {WHATSAPP_CONFIG} from '../data/whatsapp';
import {AppLink} from './AppLink';
import {Reveal} from './Reveal';
import {WhatsAppAction} from './WhatsAppAction';

interface ContactSectionProps {
  prefilledScope: CategoryKey | null;
  onClearPrefilledScope: () => void;
  embedded?: boolean;
}

type ErrorKey = 'nameRequired' | 'emailRequired' | 'emailInvalid' | 'messageTooShort';
type SubmissionState = 'idle' | 'submitting' | 'unconnected' | 'sent' | 'error';
type CopyStatus = 'idle' | 'copied' | 'failed';

interface FormErrors {
  name?: ErrorKey;
  email?: ErrorKey;
  message?: ErrorKey;
}

const REQUEST_TIMEOUT_MS = 12000;
const MIN_MESSAGE_LENGTH = 15;

function parseSafeEndpoint(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/api/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted iframe contexts
    }
  }
  try {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(helper);
    return ok;
  } catch {
    return false;
  }
}

export function ContactSection({
  prefilledScope,
  onClearPrefilledScope,
  embedded = false,
}: ContactSectionProps) {
  const {locale, content, getPath} = useLanguage();
  const privacyNotice = LEGAL_UI_COPY[locale].contactPrivacyNotice;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<CategoryKey[]>(['websites']);
  const [stage, setStage] = useState<ProjectStageKey | null>(null);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');
  const [emailCopyStatus, setEmailCopyStatus] = useState<CopyStatus>('idle');
  const [briefCopyStatus, setBriefCopyStatus] = useState<CopyStatus>('idle');

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const emailCopyTimerRef = useRef<number | null>(null);
  const briefCopyTimerRef = useRef<number | null>(null);

  const contactEndpoint = useMemo(
    () => parseSafeEndpoint(import.meta.env.VITE_CONTACT_ENDPOINT),
    [],
  );

  useEffect(() => {
    return () => {
      if (emailCopyTimerRef.current !== null) {
        window.clearTimeout(emailCopyTimerRef.current);
      }
      if (briefCopyTimerRef.current !== null) {
        window.clearTimeout(briefCopyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!prefilledScope) return;
    setSelectedScopes((prev) =>
      prev.includes(prefilledScope) ? prev : [...prev, prefilledScope],
    );
    setSubmissionState('idle');
    onClearPrefilledScope();
  }, [prefilledScope, onClearPrefilledScope]);

  const toggleScope = (scope: CategoryKey) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((item) => item !== scope) : [...prev, scope],
    );
  };

  const formattedBrief = useMemo(() => {
    const labels = content.contact.briefTemplateLabels;
    const activeScopes: CategoryKey[] =
      selectedScopes.length > 0 ? selectedScopes : ['websites'];
    const serviceNames = activeScopes
      .map((key) => content.portfolio.categoryLabels[key])
      .join(', ');
    const lines = [
      `${labels.name}: ${name.trim()}`,
      `${labels.email}: ${email.trim()}`,
      organization.trim() ? `${labels.org}: ${organization.trim()}` : null,
      `${labels.services}: ${serviceNames}`,
      stage ? `${labels.stage}: ${content.contact.fields.stageLabels[stage]}` : null,
      `${labels.overview}: ${message.trim()}`,
    ].filter(Boolean);
    return lines.join('\n');
  }, [content, name, email, organization, selectedScopes, stage, message]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = 'nameRequired';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      next.email = 'emailRequired';
    } else if (!emailPattern.test(email.trim())) {
      next.email = 'emailInvalid';
    }
    if (message.trim().length < MIN_MESSAGE_LENGTH) {
      next.message = 'messageTooShort';
    }
    return next;
  };

  const sendPayload = useCallback(async () => {
    if (!contactEndpoint) {
      setSubmissionState('unconnected');
      return;
    }
    setSubmissionState('submitting');
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        signal: controller.signal,
        body: JSON.stringify({
          locale,
          name: name.trim(),
          email: email.trim(),
          organization: organization.trim() || undefined,
          services: selectedScopes.length > 0 ? selectedScopes : ['websites'],
          stage: stage ?? undefined,
          message: message.trim(),
        }),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      setSubmissionState('sent');
    } catch {
      setSubmissionState('error');
    } finally {
      window.clearTimeout(timeoutId);
    }
  }, [contactEndpoint, locale, name, email, organization, selectedScopes, stage, message]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) {
        nameRef.current?.focus();
      } else if (validationErrors.email) {
        emailRef.current?.focus();
      } else if (validationErrors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    setBriefCopyStatus('idle');
    await sendPayload();
  };

  const handleCopyEmail = async () => {
    if (emailCopyTimerRef.current !== null) {
      window.clearTimeout(emailCopyTimerRef.current);
    }
    const ok = await copyTextToClipboard(content.brand.email);
    setEmailCopyStatus(ok ? 'copied' : 'failed');
    emailCopyTimerRef.current = window.setTimeout(
      () => setEmailCopyStatus('idle'),
      ok ? 2400 : 4200,
    );
  };

  const handleCopyBrief = async () => {
    if (briefCopyTimerRef.current !== null) {
      window.clearTimeout(briefCopyTimerRef.current);
    }
    const ok = await copyTextToClipboard(formattedBrief);
    setBriefCopyStatus(ok ? 'copied' : 'failed');
    briefCopyTimerRef.current = window.setTimeout(
      () => setBriefCopyStatus('idle'),
      ok ? 2600 : 4200,
    );
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setSelectedScopes(['websites']);
    setStage(null);
    setErrors({});
    setBriefCopyStatus('idle');
    setSubmissionState('idle');
  };

  return (
    <section
      id="contact"
      aria-labelledby={embedded ? undefined : 'contact-heading'}
      aria-label={embedded ? content.contact.heading : undefined}
      className={`relative bg-canvas overflow-hidden ${
        embedded ? 'py-14 sm:py-20 md:py-24' : 'py-20 sm:py-24 md:py-32 lg:py-36 border-t hairline'
      }`}
    >
      {/* Subtle theme-native bottom atmospheric lighting */}
      <div
        aria-hidden="true"
        className="ambient-glow-cta pointer-events-none absolute -bottom-24 left-1/4 h-[420px] w-[55vw] rounded-full opacity-55"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-12 sm:gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Contact framing, transparent next steps & placeholder details */}
          <div className="min-w-0 lg:col-span-5">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.02em] text-ink-muted">
                {content.contact.eyebrow}
              </p>
              <h2
                id="contact-heading"
                className="mt-4 font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.028em] text-ink"
              >
                {content.contact.heading}
              </h2>
              <p className="mt-5 max-w-[44ch] text-[15px] md:text-[16px] leading-[1.68] text-ink-muted">
                {content.contact.intro}
              </p>

              {/* Transparent next steps */}
              <div className="mt-9 border-t hairline pt-7">
                <h3 className="text-xs font-medium text-ink-soft">
                  {content.contact.nextStepsHeading}
                </h3>
                <ol className="mt-4 space-y-3">
                  {content.contact.nextSteps.map((step) => (
                    <li
                      key={step.index}
                      className="flex items-baseline gap-3 text-sm leading-[1.58] text-ink-muted"
                    >
                      <span className="font-mono text-xs text-accent tabular-nums shrink-0">
                        {step.index}
                      </span>
                      <span>{step.text}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <dl className="mt-9 space-y-5 border-t hairline pt-7 text-sm">
                <div className="min-w-0">
                  <dt className="text-xs text-ink-quiet">{content.contact.detailsLabel}</dt>
                  <dd className="mt-1.5 flex flex-wrap items-center gap-3">
                    <span className="font-medium text-ink break-words">
                      {content.brand.email}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={content.a11y.copyEmailLabel}
                      className="inline-flex min-h-[32px] items-center gap-1.5 rounded-sm border hairline-strong px-2.5 py-1 text-[11px] font-medium text-ink-soft transition-colors hover:border-ink/40 hover:text-ink"
                    >
                      {emailCopyStatus === 'copied' ? (
                        <>
                          <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                          <span>{content.contact.copiedAction}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>{content.contact.copyAction}</span>
                        </>
                      )}
                    </button>
                  </dd>
                  <p aria-live="polite" className="mt-1 text-xs text-ink-quiet">
                    {emailCopyStatus === 'failed' ? (
                      <span className="text-danger">{content.contact.copyFailedAction}</span>
                    ) : (
                      content.contact.copyPendingHint
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <dt className="text-xs text-ink-quiet">{content.contact.phoneLabel}</dt>
                    <dd className="mt-1 font-medium text-ink tabular-nums break-words">
                      {content.brand.phone}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs text-ink-quiet">
                      {content.contact.serviceAreaLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-ink break-words">
                      {content.brand.serviceArea}
                    </dd>
                  </div>
                </div>

                <div className="min-w-0">
                  <dt className="text-xs text-ink-quiet">{content.contact.addressLabel}</dt>
                  <dd className="mt-1 text-ink-muted break-words">
                    {content.brand.addressOptional}
                  </dd>
                </div>

                <div className="min-w-0 border-t hairline pt-5">
                  <dt className="text-xs text-ink-quiet">{WHATSAPP_CONFIG.label}</dt>
                  <dd className="mt-2">
                    <WhatsAppAction variant="contact" />
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Validated inquiry form with honest unconnected / error / live-sent states */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal delayMs={80}>
              <div className="rounded-sm border hairline bg-surface/85 p-5 sm:p-8 md:p-10">
                {submissionState === 'unconnected' ? (
                  <div role="status" aria-live="polite" className="space-y-6 py-2">
                    <div className="inline-flex items-center gap-2.5 text-sm font-medium text-note">
                      <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{content.contact.states.unconnectedTitle}</span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
                      {content.contact.states.unconnectedHeading(name.trim())}
                    </h3>

                    <p className="max-w-[54ch] text-[15px] leading-[1.68] text-ink-muted">
                      {content.contact.states.unconnectedBody(content.brand.email)}
                    </p>

                    <div className="overflow-hidden rounded-sm border hairline bg-canvas">
                      <pre className="w-full overflow-x-auto p-4 sm:p-5 font-mono text-xs leading-[1.7] text-ink-soft whitespace-pre-wrap break-words">
                        {formattedBrief}
                      </pre>
                    </div>

                    <p className="text-xs leading-[1.6] text-ink-quiet">
                      {content.contact.states.unconnectedHint}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-cta-bg px-5 py-2.5 text-xs font-medium text-cta-text transition-colors hover:bg-cta-hover"
                      >
                        {briefCopyStatus === 'copied' ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>{content.contact.states.copiedBriefCta}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>{content.contact.states.copyBriefCta}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmissionState('idle')}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-sm border hairline-strong px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ink/40"
                      >
                        {content.contact.states.editBriefCta}
                      </button>
                    </div>
                    {briefCopyStatus === 'failed' && (
                      <p role="alert" aria-live="polite" className="text-xs text-danger">
                        {content.contact.copyFailedAction}
                      </p>
                    )}
                  </div>
                ) : submissionState === 'sent' ? (
                  <div role="status" aria-live="polite" className="space-y-6 py-4">
                    <div className="inline-flex items-center gap-2.5 text-sm font-medium text-ink">
                      <CheckCircle2
                        className="h-5 w-5 text-accent shrink-0"
                        aria-hidden="true"
                      />
                      <span>{content.contact.states.sentTitle}</span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                      {content.contact.states.sentHeading(name.trim())}
                    </h3>

                    <p className="max-w-[52ch] text-[15px] leading-[1.68] text-ink-muted">
                      {content.contact.states.sentBody}
                    </p>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[44px] items-center rounded-sm border hairline-strong px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:bg-cta-bg hover:text-cta-text"
                      >
                        {content.contact.states.sentAnotherCta}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6 sm:space-y-7">
                    {submissionState === 'error' && (
                      <div
                        role="alert"
                        className="rounded-sm border border-danger/35 bg-danger/[0.07] p-4 space-y-3"
                      >
                        <p className="flex items-center gap-2 text-sm font-medium text-danger">
                          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{content.contact.states.errorTitle}</span>
                        </p>
                        <p className="text-xs leading-[1.6] text-ink/85">
                          {content.contact.states.errorBody}
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={() => void sendPayload()}
                            className="inline-flex min-h-[38px] items-center rounded-sm bg-cta-bg px-4 py-1.5 text-xs font-medium text-cta-text hover:bg-cta-hover"
                          >
                            {content.contact.states.retryCta}
                          </button>
                          <button
                            type="button"
                            onClick={handleCopyBrief}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border hairline-strong px-4 py-1.5 text-xs font-medium text-ink hover:border-ink/40"
                          >
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {briefCopyStatus === 'copied'
                                ? content.contact.states.copiedBriefCta
                                : content.contact.states.copyBriefCta}
                            </span>
                          </button>
                        </div>
                        {briefCopyStatus === 'failed' && (
                          <p aria-live="polite" className="text-xs text-danger">
                            {content.contact.copyFailedAction}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-ink-soft"
                        >
                          {content.contact.fields.nameLabel}{' '}
                          <span className="text-ink-quiet">
                            {content.contact.fields.requiredTag}
                          </span>
                        </label>
                        <input
                          ref={nameRef}
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          maxLength={100}
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                          }}
                          placeholder={content.contact.fields.namePlaceholder}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          className="mt-2.5 min-h-[46px] w-full rounded-sm border hairline-strong bg-canvas px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-quiet transition-colors focus:border-accent focus:outline-none"
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            className="mt-2 flex items-center gap-1.5 text-xs text-danger"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{content.contact.errors[errors.name]}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-ink-soft"
                        >
                          {content.contact.fields.emailLabel}{' '}
                          <span className="text-ink-quiet">
                            {content.contact.fields.requiredTag}
                          </span>
                        </label>
                        <input
                          ref={emailRef}
                          id="contact-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          maxLength={150}
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
                          }}
                          placeholder={content.contact.fields.emailPlaceholder}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          className="mt-2.5 min-h-[46px] w-full rounded-sm border hairline-strong bg-canvas px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-quiet transition-colors focus:border-accent focus:outline-none"
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            className="mt-2 flex items-center gap-1.5 text-xs text-danger"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{content.contact.errors[errors.email]}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-medium text-ink-soft"
                      >
                        {content.contact.fields.orgLabel}{' '}
                        <span className="text-ink-quiet">
                          {content.contact.fields.optionalTag}
                        </span>
                      </label>
                      <input
                        id="contact-org"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        maxLength={120}
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder={content.contact.fields.orgPlaceholder}
                        className="mt-2.5 min-h-[46px] w-full rounded-sm border hairline-strong bg-canvas px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-quiet transition-colors focus:border-accent focus:outline-none"
                      />
                    </div>

                    <fieldset>
                      <legend className="text-xs font-medium text-ink-soft">
                        {content.contact.fields.scopesLegend}
                      </legend>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {CATEGORY_KEYS.map((scope) => {
                          const selected = selectedScopes.includes(scope);
                          return (
                            <button
                              key={scope}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => toggleScope(scope)}
                              className={`inline-flex min-h-[42px] sm:min-h-[36px] items-center rounded-sm border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                                selected
                                  ? 'border-accent bg-accent/14 text-ink'
                                  : 'hairline-strong bg-canvas text-ink-muted hover:border-ink/30 hover:text-ink'
                              }`}
                            >
                              {content.portfolio.categoryLabels[scope]}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <fieldset>
                      <legend className="text-xs font-medium text-ink-soft">
                        {content.contact.fields.stageLegend}
                      </legend>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {STAGE_KEYS.map((stageKey) => {
                          const selected = stage === stageKey;
                          return (
                            <button
                              key={stageKey}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setStage(selected ? null : stageKey)}
                              className={`inline-flex min-h-[42px] sm:min-h-[36px] items-center rounded-sm border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                                selected
                                  ? 'border-accent-secondary bg-accent-secondary/16 text-ink'
                                  : 'hairline-strong bg-canvas text-ink-muted hover:border-ink/30 hover:text-ink'
                              }`}
                            >
                              {content.contact.fields.stageLabels[stageKey]}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-ink-soft"
                      >
                        {content.contact.fields.messageLabel}{' '}
                        <span className="text-ink-quiet">
                          {content.contact.fields.requiredTag}
                        </span>
                      </label>
                      <textarea
                        ref={messageRef}
                        id="contact-message"
                        name="message"
                        rows={5}
                        maxLength={3000}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) {
                            setErrors((prev) => ({...prev, message: undefined}));
                          }
                        }}
                        placeholder={content.contact.fields.messagePlaceholder}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        className="mt-2.5 w-full resize-y rounded-sm border hairline-strong bg-canvas px-4 py-3 text-base sm:text-sm leading-[1.6] text-ink placeholder:text-ink-quiet transition-colors focus:border-accent focus:outline-none"
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-danger"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{content.contact.errors[errors.message]}</span>
                          </span>
                          {errors.message === 'messageTooShort' && (
                            <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                              ({message.trim().length}/{MIN_MESSAGE_LENGTH})
                            </span>
                          )}
                        </p>
                      )}
                    </div>

                    {/* Layered privacy information (no checkbox, per confirmed UX) */}
                    <div className="rounded-sm border hairline bg-canvas/80 p-4 space-y-2.5 text-xs leading-[1.6] text-ink-muted">
                      <p className="font-medium text-ink-soft">{privacyNotice.heading}</p>
                      <p>{privacyNotice.lead}</p>
                      <dl className="grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
                        {privacyNotice.items.map((item) => (
                          <div key={item.label} className="min-w-0">
                            <dt className="inline font-medium text-ink-soft">{item.label}: </dt>
                            <dd className="inline text-ink-muted break-words">{item.value}</dd>
                          </div>
                        ))}
                      </dl>
                      {!contactEndpoint && (
                        <p className="text-note/90">{privacyNotice.unconnectedNote}</p>
                      )}
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5 text-ink-quiet">
                        <span>{privacyNotice.linksPrefix}</span>
                        <AppLink
                          href={getPath('privacyPolicy')}
                          className="text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent"
                        >
                          {privacyNotice.privacyLinkLabel}
                        </AppLink>
                        <span aria-hidden="true">·</span>
                        <AppLink
                          href={getPath('legalNotice')}
                          className="text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent"
                        >
                          {privacyNotice.legalLinkLabel}
                        </AppLink>
                        <span aria-hidden="true">·</span>
                        <AppLink
                          href={getPath('cookiePolicy')}
                          className="text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent"
                        >
                          {privacyNotice.cookiesLinkLabel}
                        </AppLink>
                      </p>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-2">
                      <p className="max-w-[38ch] text-xs leading-[1.55] text-ink-quiet">
                        {contactEndpoint ? '' : content.contact.endpointUnsetNote}
                      </p>

                      <button
                        type="submit"
                        disabled={submissionState === 'submitting'}
                        className="group inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-cta-bg px-6 py-3.5 text-sm font-medium text-cta-text whitespace-nowrap shrink-0 transition-colors hover:bg-cta-hover disabled:opacity-65"
                      >
                        {submissionState === 'submitting' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>{content.contact.submittingCta}</span>
                          </>
                        ) : (
                          <>
                            <span>
                              {contactEndpoint
                                ? content.contact.submitLiveCta
                                : content.contact.submitCta}
                            </span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
