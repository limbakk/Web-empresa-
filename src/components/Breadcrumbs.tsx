import {Fragment} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {ROUTE_SEO_MANIFEST, type RouteId} from '../data/routes';
import {AppLink} from './AppLink';

interface BreadcrumbsProps {
  routeId: RouteId;
}

export function Breadcrumbs({routeId}: BreadcrumbsProps) {
  const {locale, pages, getPath} = useLanguage();
  const items = ROUTE_SEO_MANIFEST[routeId][locale].breadcrumbs;

  if (items.length === 0) return null;

  return (
    <nav aria-label={pages.nav.breadcrumbLabel} className="mb-6 sm:mb-8">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-quiet">
        {items.map((item, idx) => {
          const isCurrent = idx === items.length - 1;
          return (
            <Fragment key={item.routeId}>
              {idx > 0 && (
                <li aria-hidden="true" className="text-ink-quiet/60 select-none">
                  /
                </li>
              )}
              <li>
                {isCurrent ? (
                  <span aria-current="page" className="text-ink-soft">
                    {item.label}
                  </span>
                ) : (
                  <AppLink
                    href={getPath(item.routeId)}
                    className="transition-colors hover:text-ink"
                  >
                    {item.label}
                  </AppLink>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
