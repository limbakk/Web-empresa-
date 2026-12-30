import {type ReactNode} from 'react';
import {type RouteId} from '../data/routes';
import {Breadcrumbs} from './Breadcrumbs';

interface PageHeaderProps {
  routeId: RouteId;
  eyebrow: string;
  title: string;
  lead: string;
  children?: ReactNode;
}

export function PageHeader({routeId, eyebrow, title, lead, children}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-canvas pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 border-b hairline">
      {/* Subtle theme-native ambient illumination */}
      <div
        aria-hidden="true"
        className="ambient-glow-header pointer-events-none absolute -top-24 right-0 h-[420px] w-[60vw] rounded-full opacity-65"
      />
      <div
        aria-hidden="true"
        className="cinema-grain pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
        <Breadcrumbs routeId={routeId} />

        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.02em] text-ink-muted">{eyebrow}</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.65rem)] font-semibold leading-[1.09] tracking-[-0.03em] text-ink">
            {title}
          </h1>
          <p className="mt-6 max-w-[58ch] text-[15.5px] sm:text-[16.5px] md:text-[17.5px] leading-[1.68] text-ink-muted">
            {lead}
          </p>
          {children && <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
