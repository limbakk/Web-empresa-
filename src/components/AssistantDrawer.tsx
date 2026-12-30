import {
  AlertCircle,
  ArrowRight,
  Info,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  type FormEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {ASSISTANT_UI_COPY} from '../data/assistantData';
import {type CategoryKey} from '../data/routes';
import {useDialogFocusTrap} from '../hooks/useDialogFocusTrap';
import {AppLink} from './AppLink';
import {WhatsAppAction} from './WhatsAppAction';

interface AssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

type UnavailableReason = 'disabled' | 'missing_key' | 'unsupported_provider' | 'network';

interface AssistantStatus {
  loading: boolean;
  available: boolean;
  reason?: UnavailableReason;
  maxMessageChars: number;
  maxHistoryMessages: number;
}

interface ChatTurn {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  suggestedScope?: CategoryKey | null;
}

const DEFAULT_MAX_CHARS = 600;
const DEFAULT_MAX_HISTORY = 8;

export function AssistantDrawer({isOpen, onClose}: AssistantDrawerProps) {
  const {locale, getPath, getContactPath} = useLanguage();
  const copy = ASSISTANT_UI_COPY[locale];

  const [status, setStatus] = useState<AssistantStatus>({
    loading: true,
    available: false,
    reason: 'disabled',
    maxMessageChars: DEFAULT_MAX_CHARS,
    maxHistoryMessages: DEFAULT_MAX_HISTORY,
  });
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [failedDraft, setFailedDraft] = useState<string | null>(null);

  const panelRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const transcriptEndRef = useRef<HTMLDivElement>(null);
  const requestAbortRef = useRef<AbortController | null>(null);

  useDialogFocusTrap({
    isOpen,
    containerRef: panelRef,
    initialFocusRef: closeButtonRef,
    onClose,
  });

  const checkAvailability = useCallback(async (signal?: AbortSignal) => {
    setStatus((prev) => ({...prev, loading: true}));
    try {
      const res = await fetch('/api/assistant', {
        method: 'GET',
        headers: {Accept: 'application/json'},
        cache: 'no-store',
        signal,
      });
      if (!res.ok) {
        setStatus((prev) => ({
          ...prev,
          loading: false,
          available: false,
          reason: res.status === 503 ? 'disabled' : 'network',
        }));
        return;
      }
      const data = (await res.json()) as {
        available?: boolean;
        reason?: UnavailableReason;
        maxMessageChars?: number;
        maxHistoryMessages?: number;
      };
      setStatus({
        loading: false,
        available: Boolean(data.available),
        reason: data.available ? undefined : data.reason ?? 'disabled',
        maxMessageChars:
          typeof data.maxMessageChars === 'number' && data.maxMessageChars > 0
            ? data.maxMessageChars
            : DEFAULT_MAX_CHARS,
        maxHistoryMessages:
          typeof data.maxHistoryMessages === 'number' && data.maxHistoryMessages > 0
            ? data.maxHistoryMessages
            : DEFAULT_MAX_HISTORY,
      });
    } catch (err) {
      if ((err as {name?: string})?.name === 'AbortError') return;
      setStatus((prev) => ({
        ...prev,
        loading: false,
        available: false,
        reason: 'network',
      }));
    }
  }, []);

  useEffect(() => {
    if (!isOpen) {
      requestAbortRef.current?.abort();
      return;
    }
    const controller = new AbortController();
    void checkAvailability(controller.signal);
    return () => {
      controller.abort();
    };
  }, [isOpen, checkAvailability]);

  useEffect(() => {
    if (isOpen && messages.length > 0) {
      transcriptEndRef.current?.scrollIntoView({block: 'end', behavior: 'smooth'});
    }
  }, [isOpen, messages.length, sending]);

  const mapErrorCode = useCallback(
    (code?: string): string => {
      switch (code) {
        case 'rate_limited':
          return copy.errors.rate_limited;
        case 'provider_rate_limited':
          return copy.errors.provider_rate_limited;
        case 'timeout':
          return copy.errors.timeout;
        case 'assistant_unavailable':
          return copy.errors.assistant_unavailable;
        case 'message_too_long':
          return copy.errors.message_too_long;
        default:
          return copy.errors.generic;
      }
    },
    [copy.errors],
  );

  const submitMessage = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || sending || !status.available) return;
      if (trimmed.length > status.maxMessageChars) {
        setErrorMsg(copy.errors.message_too_long);
        return;
      }

      setErrorMsg(null);
      setFailedDraft(null);
      setInputValue('');

      const nextUserTurn: ChatTurn = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };
      const nextHistory = [...messages, nextUserTurn].slice(-status.maxHistoryMessages);
      setMessages(nextHistory);
      setSending(true);

      requestAbortRef.current?.abort();
      const controller = new AbortController();
      requestAbortRef.current = controller;

      try {
        const res = await fetch('/api/assistant', {
          method: 'POST',
          headers: {'Content-Type': 'application/json', Accept: 'application/json'},
          body: JSON.stringify({
            locale,
            messages: nextHistory.map(({role, text}) => ({role, text})),
          }),
          signal: controller.signal,
        });

        const data = (await res.json().catch(() => ({}))) as {
          reply?: string;
          suggestedScope?: CategoryKey;
          error?: string;
          reason?: UnavailableReason;
        };

        if (!res.ok) {
          if (data.error === 'assistant_unavailable') {
            setStatus((prev) => ({
              ...prev,
              available: false,
              reason: data.reason ?? 'disabled',
            }));
          }
          setErrorMsg(mapErrorCode(data.error));
          setFailedDraft(trimmed);
          setMessages((prev) => prev.filter((item) => item.id !== nextUserTurn.id));
          return;
        }

        const replyText = typeof data.reply === 'string' ? data.reply.trim() : '';
        if (!replyText) {
          setErrorMsg(copy.errors.generic);
          setFailedDraft(trimmed);
          setMessages((prev) => prev.filter((item) => item.id !== nextUserTurn.id));
          return;
        }

        const assistantTurn: ChatTurn = {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: replyText,
          suggestedScope: data.suggestedScope ?? null,
        };
        setMessages((prev) => [...prev, assistantTurn].slice(-status.maxHistoryMessages));
      } catch (err) {
        if ((err as {name?: string})?.name === 'AbortError') return;
        setErrorMsg(copy.errors.generic);
        setFailedDraft(trimmed);
        setMessages((prev) => prev.filter((item) => item.id !== nextUserTurn.id));
      } finally {
        setSending(false);
      }
    },
    [
      copy.errors.generic,
      copy.errors.message_too_long,
      locale,
      mapErrorCode,
      messages,
      sending,
      status.available,
      status.maxHistoryMessages,
      status.maxMessageChars,
    ],
  );

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitMessage(inputValue);
  };

  const handleTextareaKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void submitMessage(inputValue);
    }
  };

  const handleReset = () => {
    requestAbortRef.current?.abort();
    setSending(false);
    setMessages([]);
    setErrorMsg(null);
    setFailedDraft(null);
    setInputValue('');
  };

  if (!isOpen) return null;

  const remainingChars = inputValue.length;
  const isOverLimit = remainingChars > status.maxMessageChars;
  const unavailableBody =
    copy.unavailableBodies[status.reason ?? 'disabled'] ?? copy.unavailableBodies.disabled;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assistant-drawer-title"
    >
      {/* Dimmed backdrop */}
      <button
        type="button"
        aria-label={copy.closeBackdropLabel}
        onClick={onClose}
        className="absolute inset-0 bg-canvas/80 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-over drawer matching ProjectDrawer aesthetic across all 5 themes */}
      <aside
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-lg flex-col border-l hairline-strong bg-surface text-ink shadow-2xl"
      >
        {/* Sticky header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b hairline bg-surface/95 px-5 sm:px-7 py-4 sm:py-5 backdrop-blur-md">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
              <h2
                id="assistant-drawer-title"
                className="truncate font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-ink"
              >
                {copy.title}
              </h2>
            </div>
            <p className="mt-0.5 truncate text-xs text-ink-muted">{copy.subtitle}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {messages.length > 0 && status.available && (
              <button
                type="button"
                onClick={handleReset}
                aria-label={copy.resetLabel}
                className="inline-flex h-10 items-center gap-1.5 rounded-sm border hairline px-3 text-xs font-medium text-ink-muted transition-colors hover:border-ink/40 hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{copy.resetLabel}</span>
              </button>
            )}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={copy.closeLabel}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border hairline text-ink-muted transition-colors hover:border-ink/40 hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div
          className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-6"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {status.loading && (
            <div className="flex items-center gap-3 rounded-sm border hairline bg-canvas-soft/60 p-5 text-sm text-ink-muted">
              <Loader2 className="h-4 w-4 animate-spin text-accent shrink-0" aria-hidden="true" />
              <span>{copy.checkingStatus}</span>
            </div>
          )}

          {!status.loading && !status.available && (
            <div className="space-y-6">
              <div className="rounded-sm border hairline-strong bg-canvas-soft/75 p-5 sm:p-6 space-y-3.5">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-note">
                  <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{copy.unavailableBadge}</span>
                </p>
                <h3 className="font-display text-xl font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
                  {copy.unavailableTitle}
                </h3>
                <p className="text-sm leading-[1.65] text-ink-muted">{unavailableBody}</p>
              </div>

              <div className="space-y-2.5">
                <AppLink
                  href={getPath('contact')}
                  onClick={onClose}
                  className="living-btn flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-cta-bg px-5 py-3 text-xs font-medium text-cta-text transition-opacity hover:opacity-90"
                >
                  <span>{copy.unavailableContactCta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </AppLink>

                <WhatsAppAction variant="mobile" onNavigate={onClose} />

                <button
                  type="button"
                  onClick={() => void checkAvailability()}
                  className="flex min-h-[40px] w-full items-center justify-center rounded-sm border hairline px-4 py-2 text-xs font-medium text-ink-muted transition-colors hover:border-ink/35 hover:text-ink"
                >
                  {copy.unavailableRetryCta}
                </button>
              </div>

              <p className="text-xs leading-[1.55] text-ink-quiet">{copy.privacyNote}</p>
            </div>
          )}

          {!status.loading && status.available && (
            <>
              {messages.length === 0 && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold leading-[1.18] tracking-[-0.024em] text-ink">
                      {copy.welcomeHeading}
                    </h3>
                    <p className="text-sm leading-[1.65] text-ink-muted">{copy.welcomeBody}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-ink-quiet">
                      {copy.starterPromptsLabel}
                    </p>
                    <div className="space-y-2">
                      {copy.starterPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => void submitMessage(prompt)}
                          className="flex w-full items-center justify-between gap-3 rounded-sm border hairline bg-canvas-soft/65 px-4 py-3 text-left text-sm text-ink transition-colors hover:border-accent/55 hover:text-accent"
                        >
                          <span>{prompt}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-quiet" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {messages.length > 0 && (
                <div className="space-y-4">
                  {messages.map((turn) => {
                    const isUser = turn.role === 'user';
                    return (
                      <div
                        key={turn.id}
                        className={`space-y-1.5 ${isUser ? 'pl-8' : 'pr-4'}`}
                      >
                        <p className="text-[11px] font-medium text-ink-quiet">
                          {isUser ? copy.visitorSpeaker : copy.assistantSpeaker}
                        </p>
                        <div
                          className={`rounded-sm border px-4 py-3 text-sm leading-[1.65] whitespace-pre-wrap break-words ${
                            isUser
                              ? 'border-accent/35 bg-accent/[0.08] text-ink'
                              : 'hairline bg-canvas-soft/75 text-ink'
                          }`}
                        >
                          {turn.text}
                        </div>

                        {!isUser && (
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1">
                            <AppLink
                              href={
                                turn.suggestedScope
                                  ? getContactPath(turn.suggestedScope)
                                  : getPath('contact')
                              }
                              onClick={onClose}
                              className="inline-flex min-h-[32px] items-center gap-1.5 text-xs font-medium text-accent transition-opacity hover:opacity-80"
                            >
                              <span>
                                {turn.suggestedScope
                                  ? copy.handoffServiceLabel(copy.scopeLabels[turn.suggestedScope])
                                  : copy.handoffContactLabel}
                              </span>
                              <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            </AppLink>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {sending && (
                <div className="flex items-center gap-2.5 text-xs text-ink-muted">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" aria-hidden="true" />
                  <span>{copy.sendingLabel}</span>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-sm border border-note/40 bg-note/[0.08] p-4 space-y-2.5 text-xs text-ink"
                >
                  <p className="flex items-start gap-2 leading-[1.55]">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-note" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    {failedDraft && (
                      <button
                        type="button"
                        onClick={() => void submitMessage(failedDraft)}
                        className="font-medium text-accent underline underline-offset-4 hover:opacity-80"
                      >
                        {copy.retryLabel}
                      </button>
                    )}
                    <AppLink
                      href={getPath('contact')}
                      onClick={onClose}
                      className="font-medium text-ink-muted underline underline-offset-4 hover:text-ink"
                    >
                      {copy.unavailableContactCta}
                    </AppLink>
                  </div>
                </div>
              )}
              <div ref={transcriptEndRef} />
            </>
          )}
        </div>

        {/* Sticky composer when available */}
        {!status.loading && status.available && (
          <form
            onSubmit={handleFormSubmit}
            className="sticky bottom-0 z-20 border-t hairline bg-surface/95 px-5 sm:px-7 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md space-y-2"
          >
            <label htmlFor="assistant-message-input" className="sr-only">
              {copy.inputLabel}
            </label>
            <div className="flex items-end gap-2.5">
              <textarea
                id="assistant-message-input"
                rows={2}
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                onKeyDown={handleTextareaKeyDown}
                placeholder={copy.inputPlaceholder}
                disabled={sending}
                maxLength={status.maxMessageChars + 40}
                className="min-h-[48px] max-h-32 flex-1 resize-y rounded-sm border hairline bg-canvas-soft px-3.5 py-2.5 text-sm leading-[1.5] text-ink placeholder:text-ink-quiet focus:border-accent focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={sending || !inputValue.trim() || isOverLimit}
                aria-label={copy.sendLabel}
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-cta-bg text-cta-text transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex items-center justify-between gap-3 text-[11px] text-ink-quiet">
              <span className="truncate">{copy.privacyNote}</span>
              <span
                className={`font-mono tabular-nums shrink-0 ${
                  isOverLimit ? 'text-note font-medium' : ''
                }`}
              >
                {remainingChars}/{status.maxMessageChars}
              </span>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}
