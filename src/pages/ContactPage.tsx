import {useCallback, useMemo} from 'react';
import {AppLink} from '../components/AppLink';
import {ContactSection} from '../components/ContactSection';
import {PageHeader} from '../components/PageHeader';
import {useLanguage} from '../context/LanguageContext';
import {CATEGORY_KEYS, type CategoryKey} from '../data/agencyData';
import {SERVICE_QUERY_PARAM} from '../data/routes';

export function ContactPage() {
  const {locale, search, pages, getPath, navigate} = useLanguage();

  const initialScope = useMemo<CategoryKey | null>(() => {
    if (!search) return null;
    const params = new URLSearchParams(search);
    const paramValue = params.get(SERVICE_QUERY_PARAM[locale]) ?? params.get('service') ?? params.get('servicio');
    if (paramValue && CATEGORY_KEYS.includes(paramValue as CategoryKey)) {
      return paramValue as CategoryKey;
    }
    return null;
  }, [search, locale]);

  const handleClearScope = useCallback(() => {
    if (!search) return;
    navigate(getPath('contact'), {replace: true, preserveScroll: true});
  }, [search, navigate, getPath]);

  return (
    <>
      <PageHeader
        routeId="contact"
        eyebrow={pages.contactPage.eyebrow}
        title={pages.contactPage.title}
        lead={pages.contactPage.lead}
      >
        <p className="text-xs text-ink-quiet">
          {pages.contactPage.faqHelperText}{' '}
          <AppLink
            href={getPath('faq')}
            className="text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent"
          >
            {pages.contactPage.faqHelperCta}
          </AppLink>
        </p>
      </PageHeader>

      <ContactSection
        prefilledScope={initialScope}
        onClearPrefilledScope={handleClearScope}
        embedded
      />
    </>
  );
}
