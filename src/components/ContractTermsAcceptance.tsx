import {useId} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {AppLink} from './AppLink';

interface ContractTermsAcceptanceProps {
  /** Controlled acceptance state. MUST default to `false` (never preselected). */
  checked: boolean;
  onChange: (accepted: boolean) => void;
  /** Optional validation error message shown below the checkbox. */
  error?: string;
  /** Optional custom identifier prefix for accessibility associations. */
  id?: string;
  disabled?: boolean;
}

/**
 * Reusable explicit contractual-terms acceptance control for FUTURE quotation
 * acceptance or online contracting workflows.
 *
 * Safeguards:
 * - Never preselected by default (caller must initialize `checked` to `false`).
 * - NOT required or displayed for general browsing or the unconnected enquiry form.
 * - Links transparently to the draft Terms of Service and Privacy Policy routes.
 */
export function ContractTermsAcceptance({
  checked,
  onChange,
  error,
  id,
  disabled = false,
}: ContractTermsAcceptanceProps) {
  const {locale, getPath} = useLanguage();
  const generatedId = useId();
  const inputId = id ?? `contract-terms-acceptance-${generatedId}`;
  const errorId = `${inputId}-error`;
  const isEs = locale === 'es-ES';

  return (
    <div className="space-y-2">
      <div className="flex items-start gap-3">
        <input
          id={inputId}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 rounded-[2px] border border-ink/30 bg-canvas-soft accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
        />
        <label
          htmlFor={inputId}
          className="text-xs leading-[1.6] text-ink-muted select-none"
        >
          {isEs ? (
            <>
              He leído y acepto expresamente las{' '}
              <AppLink
                href={getPath('termsOfService')}
                className="font-medium text-ink-soft underline decoration-ink/30 underline-offset-4 transition-colors hover:text-accent"
              >
                condiciones de contratación
              </AppLink>{' '}
              y he sido informado sobre la{' '}
              <AppLink
                href={getPath('privacyPolicy')}
                className="font-medium text-ink-soft underline decoration-ink/30 underline-offset-4 transition-colors hover:text-accent"
              >
                política de privacidad
              </AppLink>
              .
            </>
          ) : (
            <>
              I have read and explicitly accept the{' '}
              <AppLink
                href={getPath('termsOfService')}
                className="font-medium text-ink-soft underline decoration-ink/30 underline-offset-4 transition-colors hover:text-accent"
              >
                Terms of Service
              </AppLink>{' '}
              and acknowledge the{' '}
              <AppLink
                href={getPath('privacyPolicy')}
                className="font-medium text-ink-soft underline decoration-ink/30 underline-offset-4 transition-colors hover:text-accent"
              >
                Privacy Policy
              </AppLink>
              .
            </>
          )}
        </label>
      </div>

      {error && (
        <p id={errorId} role="alert" className="pl-7 text-xs text-note">
          {error}
        </p>
      )}
    </div>
  );
}
