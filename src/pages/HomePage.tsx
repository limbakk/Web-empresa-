import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {useMemo, useState} from 'react';
import {AppLink} from '../components/AppLink';
import {CtaBand} from '../components/CtaBand';
import {Hero} from '../components/Hero';
import {HorizontalCarousel} from '../components/HorizontalCarousel';
import {PricingPreviewSection} from '../components/PricingPreviewSection';
import {ProjectMediaFrame} from '../components/ProjectMediaFrame';
import {Reveal} from '../components/Reveal';
import {SceneAperture} from '../components/SceneAperture';
import {useLanguage} from '../context/LanguageContext';
import {
  getFeaturedProjects,
  PORTFOLIO_UI_COPY,
  type PortfolioProject,
} from '../data/projectsData';
import {SERVICE_ROUTE_BY_KEY} from '../data/routes';

interface HomePageProps {
  onOpenProjectId: (projectId: string) => void;
}

function hasRealVisual(project: PortfolioProject): boolean {
  return !project.desktopPreview.isPlaceholder && Boolean(project.desktopPreview.src);
}

export function HomePage({onOpenProjectId}: HomePageProps) {
  const {locale, content, pages, getPath} = useLanguage();
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);

  const featuredProjects = useMemo(() => getFeaturedProjects(locale), [locale]);
  const portfolioUi = PORTFOLIO_UI_COPY[locale];

  // Lead the gallery scene with the first genuine bundled visual while keeping every other entry in the carousel
  const spotlightProject = useMemo(
    () => featuredProjects.find(hasRealVisual) ?? null,
    [featuredProjects],
  );
  const carouselProjects = useMemo(
    () =>
      spotlightProject
        ? featuredProjects.filter((p) => p.id !== spotlightProject.id)
        : featuredProjects,
    [featuredProjects, spotlightProject],
  );

  return (
    <>
      {/* Scene 01: Opening sculptural hero */}
      <Hero />

      {/* Scene 02: Asymmetric capability stage with interactive optical aperture */}
      <section
        id="services"
        aria-labelledby="home-services-heading"
        className="relative overflow-x-clip bg-canvas py-20 sm:py-24 md:py-32"
      >
        <div aria-hidden="true" className="scene-horizon absolute inset-x-0 top-0" />
        <div
          aria-hidden="true"
          className="ambient-glow-primary pointer-events-none absolute -left-24 top-1/3 h-[420px] w-[42vw] rounded-full opacity-35"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16 items-start">
            {/* Left anchored editorial statement + reactive SVG aperture */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal>
                <p className="text-xs font-medium tracking-[0.03em] text-accent">
                  {content.services.eyebrow}
                </p>
                <h2
                  id="home-services-heading"
                  className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
                >
                  {content.services.heading}
                </h2>

                <AppLink
                  href={getPath('services')}
                  className="group mt-7 inline-flex min-h-[42px] items-center gap-2 border-b border-ink/28 pb-1 text-sm font-medium text-ink whitespace-nowrap transition-colors hover:border-accent hover:text-accent"
                >
                  <span>{pages.home.servicesOverviewCta}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </AppLink>
              </Reveal>

              <div className="mt-8 hidden md:block lg:mt-10 max-w-[180px] lg:max-w-[260px]">
                <SceneAperture activeIndex={activeServiceIndex} />
              </div>
            </div>

            {/* Right open numbered editorial ledger */}
            <div className="lg:col-span-7 border-t hairline">
              {content.services.items.map((service, idx) => {
                const targetHref = getPath(SERVICE_ROUTE_BY_KEY[service.scopeKey]);
                const isActive = activeServiceIndex === idx;
                return (
                  <Reveal key={service.id} delayMs={idx * 40}>
                    <article
                      data-active={isActive ? 'true' : 'false'}
                      onPointerEnter={() => setActiveServiceIndex(idx)}
                      onFocus={() => setActiveServiceIndex(idx)}
                      onClick={() => setActiveServiceIndex(idx)}
                      className="ledger-row group relative border-b hairline py-7 sm:py-9 px-2 sm:px-4 -mx-2 sm:-mx-4"
                    >
                      <span
                        aria-hidden="true"
                        className="ledger-trace pointer-events-none absolute left-0 right-0 bottom-[-1px] h-px"
                      />
                      <div className="flex items-start gap-5 sm:gap-7">
                        <span
                          className={`mt-1.5 font-mono text-xs tabular-nums shrink-0 transition-colors duration-200 ${
                            isActive ? 'text-accent' : 'text-ink-quiet group-hover:text-accent'
                          }`}
                        >
                          {service.index}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-4">
                            <h3 className="font-display text-xl sm:text-2xl font-semibold leading-[1.18] tracking-[-0.024em] text-ink">
                              <AppLink
                                href={targetHref}
                                className="transition-colors duration-200 hover:text-accent focus-visible:text-accent"
                              >
                                {service.title}
                              </AppLink>
                            </h3>

                            <AppLink
                              href={targetHref}
                              aria-label={`${pages.home.servicesExploreLabel}: ${service.title}`}
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border hairline bg-surface/50 text-ink-muted transition-all duration-200 group-hover:border-accent/45 group-hover:bg-accent/[0.08] group-hover:text-accent active:scale-95"
                            >
                              <ArrowUpRight
                                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </AppLink>
                          </div>

                          <p className="mt-2.5 max-w-[54ch] text-sm sm:text-[15px] leading-[1.64] text-ink-muted">
                            {service.summary}
                          </p>

                          <AppLink
                            href={targetHref}
                            className="mt-4 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-ink-soft transition-colors group-hover:text-accent"
                          >
                            <span>{pages.home.servicesExploreLabel}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </AppLink>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Scene 03: Atmospheric gallery stage — editorial spotlight + curated carousel */}
      <section
        aria-labelledby="home-projects-heading"
        className="relative overflow-hidden bg-canvas-soft py-20 sm:py-24 md:py-32"
      >
        <div aria-hidden="true" className="scene-horizon absolute inset-x-0 top-0" />
        <div
          aria-hidden="true"
          className="ambient-glow-secondary pointer-events-none absolute -right-24 top-1/4 h-[520px] w-[52vw] rounded-full opacity-45"
        />
        <div
          aria-hidden="true"
          className="cinema-grain pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <Reveal>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between pb-10 md:pb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.03em] text-accent">
                  {portfolioUi.sectionEyebrow}
                </p>
                <h2
                  id="home-projects-heading"
                  className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
                >
                  {portfolioUi.homeFeaturedHeading}
                </h2>
                <p className="mt-3 max-w-[58ch] text-xs sm:text-sm leading-[1.64] text-ink-muted">
                  {locale === 'es-ES'
                    ? 'Selección de categorías y muestras conceptuales; el material pendiente se indica dentro de cada ficha.'
                    : 'Selected categories and concept samples; any pending material is noted inside each project sheet.'}
                </p>
              </div>

              <AppLink
                href={getPath('projects')}
                className="group inline-flex min-h-[42px] items-center gap-2 border-b border-ink/28 pb-1 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors hover:border-accent hover:text-accent self-start md:self-auto"
              >
                <span>{portfolioUi.viewAllProjectsCta}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </AppLink>
            </div>
          </Reveal>

          {/* Editorial spotlight for the primary genuine visual sample */}
          {spotlightProject && (
            <Reveal className="mb-10 sm:mb-12">
              <button
                type="button"
                onClick={() => onOpenProjectId(spotlightProject.id)}
                aria-label={content.a11y.openProjectOverview(spotlightProject.title)}
                className="living-surface group grid w-full grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10 lg:items-center rounded-sm border hairline bg-surface/75 p-4 sm:p-6 lg:p-7 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <div
                  className={`relative lg:col-span-7 aspect-[16/10] w-full overflow-hidden rounded-sm border hairline ${spotlightProject.fallbackTone} transition-colors duration-300 group-hover:border-ink/25`}
                >
                  <ProjectMediaFrame
                    media={spotlightProject.desktopPreview}
                    fallbackTitle={spotlightProject.title}
                    fallbackTone={spotlightProject.fallbackTone}
                    preserveFullFrame={spotlightProject.portfolioCategory !== 'concept'}
                    placeholderLabel={spotlightProject.categoryLabel}
                  />
                </div>

                <div className="lg:col-span-5 flex flex-col justify-center space-y-4 px-1 lg:px-2">
                  <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-quiet">
                    <span>{spotlightProject.categoryLabel}</span>
                    {spotlightProject.portfolioCategory === 'concept' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-note">{spotlightProject.authorshipLabel}</span>
                      </>
                    )}
                  </p>

                  <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold leading-[1.12] tracking-[-0.026em] text-ink">
                    {spotlightProject.title}
                  </h3>

                  <p className="max-w-[44ch] text-sm sm:text-[15px] leading-[1.66] text-ink-muted">
                    {spotlightProject.summary}
                  </p>

                  <div className="pt-2">
                    <span className="inline-flex min-h-[38px] items-center gap-2 border-b border-ink/28 pb-0.5 text-xs sm:text-sm font-medium text-ink transition-colors duration-200 group-hover:border-accent group-hover:text-accent">
                      <span>{portfolioUi.viewProjectLabel}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          )}

          {/* Remaining featured works inside the swipeable gallery rail */}
          {carouselProjects.length > 0 && (
            <HorizontalCarousel
              ariaLabel={portfolioUi.homeFeaturedHeading}
              preset="wide"
              headerLeft={
                <p className="text-xs text-ink-quiet sm:hidden">{portfolioUi.swipeHint}</p>
              }
            >
              {carouselProjects.map((project) => {
                const isConcept = project.portfolioCategory === 'concept';
                const hasRealImage = hasRealVisual(project);
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onOpenProjectId(project.id)}
                    aria-label={content.a11y.openProjectOverview(project.title)}
                    className={`living-surface group flex h-full w-full min-w-0 flex-col rounded-sm border hairline p-4 sm:p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                      hasRealImage ? 'bg-surface/80' : 'typographic-plate justify-between'
                    }`}
                  >
                    {hasRealImage ? (
                      <>
                        <div
                          className={`relative aspect-[16/10] w-full overflow-hidden rounded-sm border hairline ${project.fallbackTone} transition-colors duration-300 group-hover:border-ink/22`}
                        >
                          <ProjectMediaFrame
                            media={project.desktopPreview}
                            fallbackTitle={project.title}
                            fallbackTone={project.fallbackTone}
                            preserveFullFrame={!isConcept}
                            placeholderLabel={project.categoryLabel}
                          />
                        </div>
                        <div className="mt-4 flex items-center justify-between gap-3">
                          <p className="min-w-0 truncate text-xs text-ink-quiet">
                            <span>{project.categoryLabel}</span>
                          </p>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted whitespace-nowrap shrink-0 transition-colors group-hover:text-accent">
                            <span>{portfolioUi.viewProjectLabel}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-display text-lg sm:text-xl font-semibold leading-[1.22] tracking-[-0.02em] text-ink">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm leading-[1.6] text-ink-muted line-clamp-2">
                          {project.summary}
                        </p>
                      </>
                    ) : (
                      <>
                        <div>
                          <div className="flex items-center justify-between gap-3 border-b hairline pb-3 text-[11.5px] text-ink-quiet">
                            <span className="truncate">{project.categoryLabel}</span>
                            <span className="text-note shrink-0">{project.authorshipLabel}</span>
                          </div>
                          <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold leading-[1.2] tracking-[-0.022em] text-ink">
                            {project.title}
                          </h3>
                          <p className="mt-2.5 text-xs sm:text-sm leading-[1.62] text-ink-muted line-clamp-3">
                            {project.summary}
                          </p>
                        </div>
                        <div className="mt-6 flex items-center justify-between gap-3 border-t hairline pt-3.5">
                          <span className="min-w-0 truncate text-xs text-ink-quiet">
                            {project.servicesInvolved.slice(0, 2).join(' · ')}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-soft whitespace-nowrap shrink-0 transition-colors group-hover:text-accent">
                            <span>{portfolioUi.viewProjectLabel}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </>
                    )}
                  </button>
                );
              })}
            </HorizontalCarousel>
          )}
        </div>
      </section>

      {/* Scene 04: Precision architectural pricing ledger strip */}
      <PricingPreviewSection variant="home" />

      {/* Scene 05: Cinematic optical horizon closing CTA */}
      <CtaBand
        cinematic
        secondaryHref={getPath('process')}
        secondaryLabel={pages.home.processCta}
      />
    </>
  );
}
