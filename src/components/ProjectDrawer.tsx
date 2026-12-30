import {ArrowRight, ExternalLink, Info, Monitor, Smartphone, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {type CategoryKey} from '../data/agencyData';
import {
  findPortfolioProject,
  PORTFOLIO_UI_COPY,
  type PortfolioProject,
} from '../data/projectsData';
import {SERVICE_ROUTE_BY_KEY} from '../data/routes';
import {useDialogFocusTrap} from '../hooks/useDialogFocusTrap';
import {AppLink} from './AppLink';
import {HorizontalCarousel} from './HorizontalCarousel';
import {ProjectMediaFrame} from './ProjectMediaFrame';

interface ProjectDrawerProps {
  projectId: string | null;
  onClose: () => void;
  onInquire: (scope: CategoryKey) => void;
}

type PreviewMode = 'gallery' | 'desktop' | 'mobile';

function getAuthorshipTone(authorship: PortfolioProject['authorship']): string {
  switch (authorship) {
    case 'independent':
    case 'collaborative':
      return 'text-accent';
    case 'concept':
    case 'pending':
    default:
      return 'text-note';
  }
}

export function ProjectDrawer({projectId, onClose, onInquire}: ProjectDrawerProps) {
  const {locale, content, getPath} = useLanguage();
  const [previewMode, setPreviewMode] = useState<PreviewMode>('gallery');
  const panelRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const project = findPortfolioProject(locale, projectId);
  const ui = PORTFOLIO_UI_COPY[locale];

  useEffect(() => {
    setPreviewMode('gallery');
  }, [projectId]);

  useDialogFocusTrap({
    isOpen: Boolean(project),
    containerRef: panelRef,
    initialFocusRef: closeButtonRef,
    onClose,
  });

  if (!project) return null;

  const isConcept = project.portfolioCategory === 'concept';
  const galleryItems =
    project.gallery.length > 0 ? project.gallery : [project.desktopPreview];

  const isSafeExternalUrl = (url?: string): url is string =>
    Boolean(url && (url.startsWith('https://') || url.startsWith('http://')));

  const hasLiveUrl = isSafeExternalUrl(project.liveUrl);
  const hasDemoUrl = isSafeExternalUrl(project.demoUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
    >
      {/* Dimmed backdrop */}
      <button
        type="button"
        aria-label={content.a11y.closeDrawerBackdrop}
        onClick={onClose}
        className="absolute inset-0 bg-canvas/80 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-over drawer panel */}
      <aside
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l hairline-strong bg-surface text-ink shadow-2xl"
      >
        {/* Sticky drawer header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b hairline bg-surface/95 px-5 sm:px-8 md:px-10 py-4 sm:py-5 backdrop-blur-md">
          <p className="min-w-0 truncate text-xs text-ink-muted">
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true" className="mx-2 text-ink-quiet">
              ·
            </span>
            <span className={getAuthorshipTone(project.authorship)}>
              {project.authorshipLabel}
            </span>
          </p>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={content.a11y.closeDrawer}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border hairline text-ink-muted transition-colors hover:border-ink/40 hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex-1 px-5 sm:px-8 md:px-10 py-7 sm:py-9 md:py-10 space-y-8">
          <div className="min-w-0">
            <h2
              id="drawer-project-title"
              className="font-display text-2xl sm:text-3xl md:text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.028em] text-ink"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-ink-muted">
              {project.summary}
            </p>

            {/* Optional external links (rendered ONLY when real http/https URLs exist) */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
              {hasLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-ink"
                >
                  <span>{ui.liveLinkLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {hasDemoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent"
                >
                  <span>{ui.demoLinkLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {!hasLiveUrl && !hasDemoUrl && (
                <span className="text-ink-quiet">{ui.noLinksNote}</span>
              )}
            </div>
          </div>

          {/* Horizontal screenshot gallery + Desktop / Mobile views */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-ink-muted">{ui.galleryHeading}</p>

              <div
                role="tablist"
                aria-label={ui.galleryHeading}
                className="inline-flex items-center gap-1 rounded-sm border hairline bg-canvas-soft p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewMode === 'gallery'}
                  onClick={() => setPreviewMode('gallery')}
                  className={`inline-flex min-h-[34px] items-center rounded-[2px] px-3 text-xs font-medium transition-colors ${
                    previewMode === 'gallery'
                      ? 'bg-cta-bg text-cta-text'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {locale === 'es-ES' ? 'Galería' : 'Gallery'}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewMode === 'desktop'}
                  onClick={() => setPreviewMode('desktop')}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[2px] px-3 text-xs font-medium transition-colors ${
                    previewMode === 'desktop'
                      ? 'bg-cta-bg text-cta-text'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ui.desktopTab}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewMode === 'mobile'}
                  onClick={() => setPreviewMode('mobile')}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[2px] px-3 text-xs font-medium transition-colors ${
                    previewMode === 'mobile'
                      ? 'bg-cta-bg text-cta-text'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ui.mobileTab}</span>
                </button>
              </div>
            </div>

            {previewMode === 'gallery' && (
              <HorizontalCarousel
                ariaLabel={`${project.title} — ${ui.galleryHeading}`}
                preset="single"
                compact
                resetKey={project.id}
                alwaysShowIndicator={galleryItems.length > 1}
              >
                {galleryItems.map((item) => (
                  <figure key={item.id} className="space-y-2.5">
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden rounded-sm border hairline ${project.fallbackTone}`}
                    >
                      <ProjectMediaFrame
                        media={item}
                        fallbackTitle={project.title}
                        fallbackTone={project.fallbackTone}
                        preserveFullFrame={!isConcept}
                        sizes="(max-width: 672px) calc(100vw - 40px), 592px"
                        placeholderLabel={
                          item.device === 'mobile'
                            ? ui.placeholderMobileBadge
                            : ui.placeholderDesktopBadge
                        }
                        showSpec
                      />
                    </div>
                    <figcaption className="text-xs leading-[1.55] text-ink-quiet">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </HorizontalCarousel>
            )}

            {previewMode === 'desktop' && (
              <figure className="space-y-2.5">
                <div
                  className={`aspect-[16/10] w-full overflow-hidden rounded-sm border hairline ${project.fallbackTone}`}
                >
                  <ProjectMediaFrame
                    media={project.desktopPreview}
                    fallbackTitle={project.title}
                    fallbackTone={project.fallbackTone}
                    preserveFullFrame={!isConcept}
                    sizes="(max-width: 672px) calc(100vw - 40px), 592px"
                    placeholderLabel={ui.placeholderDesktopBadge}
                    showSpec
                  />
                </div>
                <figcaption className="text-xs leading-[1.55] text-ink-quiet">
                  {project.desktopPreview.caption}
                </figcaption>
              </figure>
            )}

            {previewMode === 'mobile' && (
              <figure className="space-y-2.5">
                <div className="flex justify-center rounded-sm border hairline bg-canvas py-6 px-4">
                  <div className="w-full max-w-[260px] rounded-[20px] border hairline-strong bg-canvas-soft p-2.5 shadow-xl">
                    <div
                      className={`aspect-[9/16] w-full overflow-hidden rounded-[12px] border hairline ${project.fallbackTone}`}
                    >
                      <ProjectMediaFrame
                        media={project.mobilePreview}
                        fallbackTitle={project.title}
                        fallbackTone={project.fallbackTone}
                        preserveFullFrame={!isConcept}
                        compact
                        sizes="240px"
                        placeholderLabel={ui.placeholderMobileBadge}
                        showSpec
                      />
                    </div>
                  </div>
                </div>
                <figcaption className="text-xs leading-[1.55] text-ink-quiet">
                  {project.mobilePreview.caption}
                  {project.mobilePreview.isPlaceholder && (
                    <> — {ui.previewPlaceholderHint}</>
                  )}
                </figcaption>
              </figure>
            )}
          </div>

          {/* Authorship & attribution safeguard box */}
          <div className="rounded-sm border hairline bg-canvas-soft p-4 sm:p-5 space-y-2 text-xs leading-[1.65] text-ink-muted">
            <p className="flex items-center gap-2 font-medium text-ink">
              <Info className="h-4 w-4 shrink-0 text-note" aria-hidden="true" />
              <span>{ui.authorshipHeading}: {project.authorshipLabel}</span>
            </p>
            <p>{project.authorshipNote}</p>
            <p>
              <span className="font-medium text-ink-soft">
                {content.drawer.idealForHeading}:{' '}
              </span>
              {project.idealFor}
            </p>
          </div>

          {/* Multi-location site structure (hub + separate location pages) */}
          {project.locations && project.locations.length > 0 && (
            <section
              aria-labelledby="project-locations-heading"
              className="rounded-sm border hairline bg-canvas-soft p-4 sm:p-5 space-y-4"
            >
              <div className="space-y-1.5">
                <h3
                  id="project-locations-heading"
                  className="font-display text-sm font-semibold tracking-[-0.01em] text-ink"
                >
                  {locale === 'es-ES'
                    ? 'Arquitectura multisede (páginas independientes)'
                    : 'Multi-location structure (separate pages)'}
                </h3>
                <p className="text-xs leading-[1.6] text-ink-muted">
                  {locale === 'es-ES'
                    ? 'Cada sede mantiene su propia página y ficha independiente. No se mezclan servicios, horarios, personal, tarifas ni datos de contacto entre centros.'
                    : 'Each location keeps its own separate page and record. Services, schedules, staff, pricing, and contact details are never merged across centres.'}
                </p>
              </div>

              <div className="space-y-3">
                {project.locations.map((loc) => (
                  <div
                    key={loc.id}
                    className="rounded-sm border hairline bg-canvas p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <div>
                        <p className="text-[11px] font-medium text-accent">
                          {loc.roleLabel}
                        </p>
                        <h4 className="mt-0.5 font-display text-[15px] font-semibold text-ink">
                          {loc.name}
                        </h4>
                      </div>
                      <code className="font-mono text-[11px] text-ink-soft break-all">
                        {loc.pathOrUrl}
                      </code>
                    </div>

                    <p className="text-xs leading-[1.62] text-ink-muted">
                      {loc.summary}
                    </p>

                    {loc.pendingDetails.length > 0 && (
                      <ul className="border-t hairline pt-2.5 space-y-1 text-[11px] leading-[1.55] text-ink-quiet">
                        {loc.pendingDetails.map((detail) => (
                          <li key={detail}>— {detail}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Purpose & work performed */}
          <div className="grid gap-7 sm:grid-cols-2">
            <div className="min-w-0">
              <h3 className="font-display text-sm font-semibold tracking-[-0.01em] text-ink">
                {ui.purposeHeading}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.68] text-ink-muted">
                {project.purpose}
              </p>
            </div>

            <div className="min-w-0">
              <h3 className="font-display text-sm font-semibold tracking-[-0.01em] text-ink">
                {ui.workPerformedHeading}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.68] text-ink-muted">
                {project.workPerformed}
              </p>
            </div>
          </div>

          {/* Services involved & technologies */}
          <div className="grid gap-6 sm:grid-cols-2 border-t hairline pt-7">
            <div className="min-w-0">
              <h3 className="text-xs font-medium text-ink-quiet">
                {ui.servicesInvolvedHeading}
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-ink-soft">
                {project.servicesInvolved.join(' · ')}
              </p>
            </div>
            <div className="min-w-0">
              <h3 className="text-xs font-medium text-ink-quiet">
                {ui.technologiesHeading}
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-ink-soft">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>

          {/* Approach & Deliverables */}
          <div className="border-t hairline pt-7 space-y-6">
            <div>
              <h3 className="font-display text-sm font-semibold tracking-[-0.01em] text-ink">
                {ui.approachHeading}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.68] text-ink-muted">
                {project.approach}
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold tracking-[-0.01em] text-ink">
                {ui.deliverablesHeading}
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 text-sm text-ink-soft">
                {project.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="border-b hairline pb-3 text-[13.5px] leading-[1.5]"
                  >
                    {deliverable}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Explicit pending information/assets list */}
          {project.pendingChecklist.length > 0 && (
            <div className="border-t hairline pt-6">
              <h3 className="text-xs font-medium text-note/90">
                {ui.pendingHeading}
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs leading-[1.6] text-ink-muted">
                {project.pendingChecklist.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sticky drawer footer action */}
        <div className="sticky bottom-0 z-20 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t hairline bg-surface/95 px-5 sm:px-8 md:px-10 pt-4 sm:py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] backdrop-blur-md">
          <div className="min-w-0 space-y-1.5">
            <AppLink
              href={getPath(SERVICE_ROUTE_BY_KEY[project.serviceCategoryKey])}
              onClick={onClose}
              className="inline-flex min-h-[36px] sm:min-h-0 items-center gap-1.5 text-xs font-medium text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              <span>
                {locale === 'es-ES'
                  ? `Ver servicio relacionado`
                  : `Explore related service`}
              </span>
              <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
            </AppLink>
            <p className="text-[11px] leading-[1.45] text-ink-quiet">
              {project.technicalNotes[1]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onInquire(project.serviceCategoryKey)}
            className="group inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-cta-bg px-5 py-3 text-xs font-medium text-cta-text whitespace-nowrap shrink-0 transition-colors hover:bg-cta-hover"
          >
            <span>{content.drawer.similarProjectCta}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </aside>
    </div>
  );
}
