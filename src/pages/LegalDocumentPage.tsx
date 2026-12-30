import {ArrowRight, ArrowUp, Info, ShieldCheck} from 'lucide-react';
import {type ReactNode} from 'react';
import {AppLink} from '../components/AppLink';
import {PageHeader} from '../components/PageHeader';
import {useCookieConsent} from '../context/CookieConsentContext';
import {useLanguage} from '../context/LanguageContext';
import {LEGAL_DOCUMENTS, LEGAL_UI_COPY, type LegalRouteId} from '../data/legalData';
import {LEGAL_ROUTE_IDS} from '../data/routes';

interface LegalDocumentPageProps {
  routeId: LegalRouteId;
}

/**
 * Highlights explicit bracketed placeholders like `[NIF/CIF pendiente]` using
 * safe React nodes so reviewers can spot every missing field quickly.
 */
function renderWithPlaceholders(text: string): ReactNode {
  const parts = text.split(/(\[[^[\]]+\])/g);
  return parts.map((part, idx) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={idx}
          className="font-mono text-[0.9em] text-note/95 break-words"
        >
          {part}
        </span>
      );
    }
    return part;
  });
}

export function LegalDocumentPage({routeId}: LegalDocumentPageProps) {
  const {locale, getPath} = useLanguage();
  const {openPreferences} = useCookieConsent();
  const doc = LEGAL_DOCUMENTS[locale][routeId];
  const legalUi = LEGAL_UI_COPY[locale];

  const siblingLegalIds = LEGAL_ROUTE_IDS.filter((id) => id !== routeId);

  return (
    <>
      <PageHeader
        routeId={routeId}
        eyebrow={doc.eyebrow}
        title={doc.title}
        lead={doc.lead}
      >
        <dl className="flex flex-wrap gap-x-8 gap-y-4 border-t hairline pt-6 w-full">
          {doc.metaItems.map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="text-[11px] text-ink-quiet">{item.label}</dt>
              <dd className="mt-1 font-mono text-xs text-ink-soft tabular-nums">
                {renderWithPlaceholders(item.value)}
              </dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      <section className="bg-canvas py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          {/* Provisional draft notice banner */}
          <div
            role="note"
            className="rounded-sm border border-note/30 bg-note/[0.06] p-5 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-note"
                aria-hidden="true"
              />
              <div className="min-w-0 space-y-1.5">
                <p className="text-sm font-medium text-note">{doc.draftBannerTitle}</p>
                <p className="max-w-[78ch] text-xs sm:text-[13px] leading-[1.68] text-ink-soft">
                  {renderWithPlaceholders(doc.draftBannerBody)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Section index (sticky on desktop, compact collapsible jump list on mobile) */}
            <aside className="min-w-0 lg:col-span-3">
              <nav
                aria-label={doc.tocHeading}
                className="lg:sticky lg:top-28 border-b hairline pb-6 lg:border-b-0 lg:pb-0"
              >
                <p className="text-xs font-medium text-ink-quiet">{doc.tocHeading}</p>
                <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  {doc.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-2.5 py-1 text-xs leading-[1.5] text-ink-muted transition-colors hover:text-ink"
                      >
                        <span className="font-mono text-[11px] text-ink-quiet tabular-nums shrink-0 group-hover:text-accent">
                          {section.number}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>

                {doc.showCookieManagerButton && (
                  <div className="mt-7 border-t hairline pt-6 space-y-3">
                    <button
                      type="button"
                      onClick={openPreferences}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm border hairline-strong bg-surface px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-accent/60 hover:text-ink"
                    >
                      <ShieldCheck className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                      <span>{doc.cookieManagerButtonLabel}</span>
                    </button>
                    {doc.cookieManagerHelper && (
                      <p className="text-[11px] leading-[1.55] text-ink-quiet">
                        {doc.cookieManagerHelper}
                      </p>
                    )}
                  </div>
                )}
              </nav>
            </aside>

            {/* Legal document clauses */}
            <article className="min-w-0 lg:col-span-9 divide-y hairline border-t hairline">
              {doc.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="py-9 sm:py-11 scroll-mt-24"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent tabular-nums shrink-0">
                      {section.number}
                    </span>
                    <h2
                      id={`${section.id}-heading`}
                      className="font-display text-xl sm:text-2xl font-semibold leading-[1.25] tracking-[-0.02em] text-ink"
                    >
                      {section.title}
                    </h2>
                  </div>

                  {section.paragraphs && (
                    <div className="mt-5 max-w-[70ch] space-y-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-ink-muted">
                      {section.paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{renderWithPlaceholders(paragraph)}</p>
                      ))}
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="mt-5 max-w-[70ch] space-y-2.5 text-[14.5px] sm:text-[15px] leading-[1.7] text-ink-muted list-disc pl-5 marker:text-ink-quiet">
                      {section.bullets.map((item, idx) => (
                        <li key={idx}>{renderWithPlaceholders(item)}</li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="mt-6 overflow-x-auto rounded-sm border hairline bg-surface/70">
                      <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-[13px] leading-[1.6]">
                        <caption className="sr-only">{section.table.caption}</caption>
                        <thead>
                          <tr className="border-b hairline text-ink-soft">
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                scope="col"
                                className="px-4 py-3 font-medium text-left align-top"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y hairline text-ink-muted">
                          {section.table.rows.map((row, rowIdx) => (
                            <tr key={rowIdx}>
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={cellIdx}
                                  className={`px-4 py-3.5 align-top break-words ${
                                    cellIdx === 0 ? 'font-medium text-ink-soft' : ''
                                  }`}
                                >
                                  {renderWithPlaceholders(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.note && (
                    <p className="mt-5 max-w-[70ch] rounded-sm border hairline bg-surface/75 px-4 py-3.5 text-xs sm:text-[13px] leading-[1.68] text-ink-soft">
                      {renderWithPlaceholders(section.note)}
                    </p>
                  )}
                </section>
              ))}

              {/* Sibling legal pages & contact link */}
              <div className="py-10 sm:py-12 space-y-6">
                <div className="space-y-2">
                  <h2 className="font-display text-lg font-semibold tracking-[-0.015em] text-ink">
                    {doc.relatedHeading}
                  </h2>
                  <p className="max-w-[60ch] text-sm leading-[1.65] text-ink-muted">
                    {doc.relatedNote}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {siblingLegalIds.map((id) => (
                    <AppLink
                      key={id}
                      href={getPath(id)}
                      className="group flex min-h-[52px] items-center justify-between gap-3 rounded-sm border hairline bg-surface/75 px-4 py-3 text-xs font-medium text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
                    >
                      <span>{legalUi.footerLinks[id]}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-ink-quiet transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink"
                        aria-hidden="true"
                      />
                    </AppLink>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <AppLink
                    href={getPath('contact')}
                    className="inline-flex min-h-[42px] items-center gap-2 text-sm font-medium text-ink underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    <span>{doc.contactCtaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </AppLink>

                  <button
                    type="button"
                    onClick={() => {
                      const prefersReduced = window.matchMedia?.(
                        '(prefers-reduced-motion: reduce)',
                      ).matches;
                      window.scrollTo({top: 0, behavior: prefersReduced ? 'auto' : 'smooth'});
                    }}
                    className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{locale === 'es-ES' ? 'Volver arriba' : 'Back to top'}</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
