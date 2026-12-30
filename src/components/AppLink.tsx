import {type AnchorHTMLAttributes, type MouseEvent} from 'react';
import {useLanguage} from '../context/LanguageContext';

interface AppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  transitionMode?: 'route' | 'locale';
}

/**
 * Progressive SPA link using real <a href> attributes so middle-click,
 * open-in-new-tab, copy-link, downloads, external links, and crawlers all work natively.
 */
export function AppLink({
  href,
  onClick,
  target,
  download,
  transitionMode,
  ...rest
}: AppLinkProps) {
  const {navigate} = useLanguage();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      target === '_blank' ||
      download !== undefined
    ) {
      return;
    }

    const isInternal = href.startsWith('/') && !href.startsWith('//');
    if (!isInternal) return;

    event.preventDefault();
    navigate(href, transitionMode ? {transitionMode} : undefined);
  };

  return <a href={href} target={target} download={download} onClick={handleClick} {...rest} />;
}
