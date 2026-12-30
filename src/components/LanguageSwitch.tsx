import {useLanguage} from '../context/LanguageContext';
import {AppLink} from './AppLink';

interface LanguageSwitchProps {
  className?: string;
}

export function LanguageSwitch({className = ''}: LanguageSwitchProps) {
  const {locale, content, getEquivalentLocalePath} = useLanguage();
  const isEs = locale === 'es-ES';
  const esHref = getEquivalentLocalePath('es-ES');
  const enHref = getEquivalentLocalePath('en');

  return (
    <div
      role="group"
      aria-label={content.a11y.languageSwitchLabel}
      className={`inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.02em] whitespace-nowrap shrink-0 ${className}`}
    >
      <AppLink
        href={esHref}
        hrefLang="es-ES"
        transitionMode="locale"
        aria-label={content.a11y.switchToEs}
        aria-current={isEs ? 'true' : undefined}
        className={`inline-flex min-h-[36px] lg:min-h-0 items-center px-1 py-1 transition-colors duration-200 ${
          isEs
            ? 'text-ink underline decoration-ink/75 underline-offset-4'
            : 'text-ink-quiet hover:text-ink-soft'
        }`}
      >
        ES
      </AppLink>
      <span aria-hidden="true" className="text-ink-quiet/70 select-none">
        /
      </span>
      <AppLink
        href={enHref}
        hrefLang="en"
        transitionMode="locale"
        aria-label={content.a11y.switchToEn}
        aria-current={!isEs ? 'true' : undefined}
        className={`inline-flex min-h-[36px] lg:min-h-0 items-center px-1 py-1 transition-colors duration-200 ${
          !isEs
            ? 'text-ink underline decoration-ink/75 underline-offset-4'
            : 'text-ink-quiet hover:text-ink-soft'
        }`}
      >
        EN
      </AppLink>
    </div>
  );
}
