import {ArrowRight, ChevronDown} from 'lucide-react';
import {type KeyboardEvent, useMemo, useRef, useState} from 'react';
import {AppLink} from '../components/AppLink';
import {CtaBand} from '../components/CtaBand';
import {PageHeader} from '../components/PageHeader';
import {useLanguage} from '../context/LanguageContext';
import {type FaqCategoryKey} from '../data/pagesData';

const FAQ_CATEGORIES: FaqCategoryKey[] = [
  'all',
  'general',
  'services',
  'process',
  'seo',
  'projects',
];

export function FaqPage() {
  const {locale, pages, getPath} = useLanguage();
  const page = pages.faqPage;
  const [activeCategory, setActiveCategory] = useState<FaqCategoryKey>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'all') return page.items;
    return page.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, page.items]);

  const handleCategoryChange = (key: FaqCategoryKey) => {
    setActiveCategory(key);
    setOpenIndex(0);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % FAQ_CATEGORIES.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + FAQ_CATEGORIES.length) % FAQ_CATEGORIES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = FAQ_CATEGORIES.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    handleCategoryChange(FAQ_CATEGORIES[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <>
      <PageHeader
        routeId="faq"
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
      />

      <section className="bg-canvas-soft py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <div className="max-w-full overflow-x-auto pb-2 no-scrollbar">
            <div
              role="tablist"
              aria-label={page.filterLabel}
              className="inline-flex flex-nowrap sm:flex-wrap items-center gap-1 rounded-sm border hairline bg-surface p-1"
            >
              {FAQ_CATEGORIES.map((category, idx) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`faq-tab-${category}`}
                    type="button"
                    role="tab"
                    tabIndex={isActive ? 0 : -1}
                    aria-selected={isActive}
                    aria-controls="faq-items-panel"
                    onClick={() => handleCategoryChange(category)}
                    onKeyDown={(event) => handleTabKeyDown(event, idx)}
                    className={`inline-flex min-h-[40px] md:min-h-[34px] items-center rounded-[2px] px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-cta-bg text-cta-text'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {page.categories[category]}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="faq-items-panel"
            role="tabpanel"
            aria-labelledby={`faq-tab-${activeCategory}`}
            className="mt-10 max-w-4xl border-t hairline"
          >
            {visibleItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="border-b hairline">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-page-panel-${idx}`}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-5 py-5 sm:py-6 text-left"
                  >
                    <span className="font-display text-[17px] sm:text-[18px] font-medium leading-[1.35] text-ink">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-accent' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-page-panel-${idx}`}
                      className="pb-6 pr-4 sm:pr-8 text-[15px] leading-[1.68] text-ink-muted"
                    >
                      <p className="mb-2 text-xs text-ink-quiet">
                        {page.categories[item.category]}
                      </p>
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 max-w-4xl flex flex-wrap items-center gap-x-7 gap-y-3 border-t hairline pt-7 text-xs font-medium">
            <span className="text-ink-quiet">
              {locale === 'es-ES' ? 'Explora también:' : 'Explore further:'}
            </span>
            <AppLink
              href={getPath('services')}
              className="inline-flex min-h-[38px] items-center gap-1.5 text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent"
            >
              <span>{pages.footer.allServicesLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </AppLink>
            <AppLink
              href={getPath('process')}
              className="inline-flex min-h-[38px] items-center text-ink-muted transition-colors hover:text-ink"
            >
              {pages.nav.process}
            </AppLink>
            <AppLink
              href={getPath('projects')}
              className="inline-flex min-h-[38px] items-center text-ink-muted transition-colors hover:text-ink"
            >
              {pages.nav.projects}
            </AppLink>
          </div>
        </div>
      </section>

      <CtaBand heading={page.ctaHeading} body={page.ctaBody} />
    </>
  );
}
