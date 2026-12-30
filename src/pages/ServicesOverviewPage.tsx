import {ArrowRight} from 'lucide-react';
import {AppLink} from '../components/AppLink';
import {CtaBand} from '../components/CtaBand';
import {PageHeader} from '../components/PageHeader';
import {Reveal} from '../components/Reveal';
import {useLanguage} from '../context/LanguageContext';
import {SERVICE_ROUTE_BY_KEY} from '../data/routes';

export function ServicesOverviewPage() {
  const {content, pages, getPath, getContactPath} = useLanguage();
  const hub = pages.servicesHub;

  return (
    <>
      <PageHeader
        routeId="services"
        eyebrow={hub.eyebrow}
        title={hub.title}
        lead={hub.lead}
      />

      <section className="bg-canvas-soft py-14 sm:py-16 md:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <div className="border-t hairline">
            {content.services.items.map((service, idx) => {
              const detailPath = getPath(SERVICE_ROUTE_BY_KEY[service.scopeKey]);
              return (
                <Reveal key={service.id} delayMs={idx * 35}>
                  <article className="living-row group grid grid-cols-1 gap-5 border-b hairline py-7 sm:py-8 md:grid-cols-12 md:gap-8 md:items-center">
                    <div className="md:col-span-8 flex items-start gap-4 min-w-0">
                      <span className="mt-1.5 font-mono text-xs text-accent tabular-nums shrink-0">
                        {service.index}
                      </span>
                      <div className="min-w-0 space-y-1.5">
                        <h2 className="font-display text-xl sm:text-2xl font-semibold leading-[1.2] tracking-[-0.022em] text-ink">
                          <AppLink
                            href={detailPath}
                            className="transition-colors group-hover:text-ink"
                          >
                            {service.title}
                          </AppLink>
                        </h2>
                        <p className="max-w-[58ch] text-sm sm:text-[15px] leading-[1.6] text-ink-muted">
                          {service.summary}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-4 flex flex-wrap md:justify-end items-center gap-x-6 gap-y-2 pl-8 md:pl-0">
                      <AppLink
                        href={detailPath}
                        className="living-btn group/btn inline-flex min-h-[40px] items-center gap-2 rounded-sm border hairline-strong px-4 py-2 text-xs font-medium text-ink whitespace-nowrap hover:border-accent hover:text-accent"
                      >
                        <span>{hub.viewServiceCta}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </AppLink>

                      <AppLink
                        href={getContactPath(service.scopeKey)}
                        className="inline-flex min-h-[36px] items-center text-xs font-medium text-ink-muted whitespace-nowrap transition-colors hover:text-ink"
                      >
                        {hub.askServiceCta}
                      </AppLink>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand heading={hub.ctaHeading} body={hub.ctaBody} />
    </>
  );
}
