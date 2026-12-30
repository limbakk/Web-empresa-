import {ArrowRight} from 'lucide-react';
import {AppLink} from '../components/AppLink';
import {CtaBand} from '../components/CtaBand';
import {PageHeader} from '../components/PageHeader';
import {Reveal} from '../components/Reveal';
import {useLanguage} from '../context/LanguageContext';

export function AboutPage() {
  const {pages, getPath} = useLanguage();
  const page = pages.aboutPage;

  return (
    <>
      <PageHeader
        routeId="about"
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
      />

      <section className="bg-canvas-soft py-14 sm:py-16 md:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7 min-w-0 space-y-4">
              <h2 className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold tracking-[-0.024em] text-ink">
                {page.summaryHeading}
              </h2>
              {page.summaryParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="max-w-[58ch] text-sm sm:text-[15.5px] leading-[1.7] text-ink-muted"
                >
                  {paragraph}
                </p>
              ))}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 border-t hairline text-xs font-medium">
                <AppLink
                  href={getPath('services')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent"
                >
                  <span>{pages.footer.allServicesLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </AppLink>
                <AppLink
                  href={getPath('process')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent"
                >
                  <span>{pages.nav.process}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </AppLink>
                <AppLink
                  href={getPath('projects')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent"
                >
                  <span>{pages.nav.projects}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </AppLink>
              </div>
            </Reveal>

            <Reveal delayMs={50} className="lg:col-span-5 min-w-0">
              <div className="rounded-sm border hairline bg-surface/85 p-6 sm:p-7">
                <h2 className="text-xs font-medium text-ink-quiet">
                  {page.identityHeading}
                </h2>
                <dl className="mt-4 divide-y hairline text-sm">
                  {page.identityFields.map((field) => (
                    <div
                      key={field.label}
                      className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="text-xs text-ink-quiet shrink-0">{field.label}</dt>
                      <dd className="font-medium text-ink sm:text-right break-words">
                        {field.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand heading={page.ctaHeading} body={page.ctaBody} />
    </>
  );
}
