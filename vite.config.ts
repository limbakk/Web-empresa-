import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {handleAssistantRequest} from './server/assistantHandler';
import {
  buildSitemapXml,
  buildStructuredData,
  CANONICAL_DOMAIN_PLACEHOLDER,
  GLOBAL_BRAND_META,
  type Locale,
  NOT_FOUND_META,
  NOT_FOUND_PATHS,
  resolveRouteFromPath,
  ROUTE_IDS,
  ROUTE_PATHS,
  ROUTE_SEO_MANIFEST,
  type RouteId,
} from './src/data/routes';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function injectRouteSeoIntoHtml(
  templateHtml: string,
  routeId: RouteId,
  locale: Locale,
  origin: string,
): string {
  const brand = GLOBAL_BRAND_META[locale];
  const entry = ROUTE_SEO_MANIFEST[routeId][locale];
  const esUrl = `${origin}${ROUTE_PATHS[routeId]['es-ES']}`;
  const enUrl = `${origin}${ROUTE_PATHS[routeId].en}`;
  const currentUrl = locale === 'en' ? enUrl : esUrl;
  const jsonLd = JSON.stringify(buildStructuredData(routeId, locale, origin)).replace(
    /</g,
    '\\u003c',
  );

  const safeTitle = escapeHtmlText(entry.title);
  const safeTitleAttr = escapeHtmlAttr(entry.title);
  const safeDescAttr = escapeHtmlAttr(entry.description);
  const safeBrandAttr = escapeHtmlAttr(brand.name);

  let html = templateHtml;
  html = html.replace(/<html([^>]*)lang="[^"]*"/i, `<html$1lang="${locale}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDescAttr}" />`,
  );
  const robotsContent = entry.noIndexDraft
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${robotsContent}" />`,
  );
  html = html.replace(
    /<meta\s+name="author"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="author" content="${safeBrandAttr}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${currentUrl}" />`,
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="es-ES"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="es-ES" href="${esUrl}" />`,
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="en" href="${enUrl}" />`,
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="x-default" href="${esUrl}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:site_name"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:site_name" content="${safeBrandAttr}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:locale" content="${brand.ogLocale}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:locale:alternate"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:locale:alternate" content="${brand.ogLocaleAlternate}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${currentUrl}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitleAttr}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDescAttr}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDescAttr}" />`,
  );
  html = html.replace(
    /<script\s+id="structured-data-ld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="structured-data-ld" type="application/ld+json">${jsonLd}</script>`,
  );

  // Genuine semantic fallback for non-JS crawlers (no hidden CSS text or keyword stuffing)
  const navRoutes: {id: RouteId; label: string}[] =
    locale === 'en'
      ? [
          {id: 'home', label: 'Home'},
          {id: 'services', label: 'Services'},
          {id: 'pricing', label: 'Pricing'},
          {id: 'projects', label: 'Projects'},
          {id: 'process', label: 'How We Work'},
          {id: 'faq', label: 'FAQ'},
          {id: 'contact', label: 'Contact'},
        ]
      : [
          {id: 'home', label: 'Inicio'},
          {id: 'services', label: 'Servicios'},
          {id: 'pricing', label: 'Precios'},
          {id: 'projects', label: 'Proyectos'},
          {id: 'process', label: 'Cómo trabajamos'},
          {id: 'faq', label: 'Preguntas frecuentes'},
          {id: 'contact', label: 'Contacto'},
        ];
  const headingText = escapeHtmlText(entry.title.split(' — ')[0] ?? entry.title);
  const descText = escapeHtmlText(entry.description);
  const navLinksHtml = navRoutes
    .map(
      (item) =>
        `<a href="${ROUTE_PATHS[item.id][locale]}">${escapeHtmlText(item.label)}</a>`,
    )
    .join(' · ');
  const faqHtml =
    entry.faqItems && entry.faqItems.length > 0
      ? `<dl>${entry.faqItems
          .map(
            (faq) =>
              `<dt>${escapeHtmlText(faq.question)}</dt><dd>${escapeHtmlText(faq.answer)}</dd>`,
          )
          .join('')}</dl>`
      : '';
  const noscriptBlock = `<noscript><main><h1>${headingText}</h1><p>${descText}</p><nav>${navLinksHtml}</nav>${faqHtml}</main></noscript>`;
  html = html.replace(
    /<div\s+id="root"><\/div>/i,
    `<div id="root"></div>${noscriptBlock}`,
  );

  return html;
}

function injectNotFoundSeoIntoHtml(
  templateHtml: string,
  locale: Locale,
  origin: string,
): string {
  const brand = GLOBAL_BRAND_META[locale];
  const meta = NOT_FOUND_META[locale];
  const esUrl = `${origin}${NOT_FOUND_PATHS['es-ES']}`;
  const enUrl = `${origin}${NOT_FOUND_PATHS.en}`;
  const currentUrl = locale === 'en' ? enUrl : esUrl;
  const safeTitle = escapeHtmlText(meta.title);
  const safeTitleAttr = escapeHtmlAttr(meta.title);
  const safeDescAttr = escapeHtmlAttr(meta.description);
  const safeBrandAttr = escapeHtmlAttr(brand.name);

  let html = templateHtml;
  html = html.replace(/<html([^>]*)lang="[^"]*"/i, `<html$1lang="${locale}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDescAttr}" />`,
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="noindex, follow" />`,
  );
  html = html.replace(
    /<meta\s+name="author"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="author" content="${safeBrandAttr}" />`,
  );
  html = html.replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, '');
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="es-ES"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="es-ES" href="${esUrl}" />`,
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="en" href="${enUrl}" />`,
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="x-default" href="${esUrl}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:site_name"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:site_name" content="${safeBrandAttr}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:locale" content="${brand.ogLocale}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:locale:alternate"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:locale:alternate" content="${brand.ogLocaleAlternate}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${currentUrl}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitleAttr}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDescAttr}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDescAttr}" />`,
  );
  html = html.replace(
    /\s*<script\s+id="structured-data-ld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    '',
  );

  return html;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Local dev mirror of /api/assistant Vercel Function (serve-only, never bundled to client)
      {
        name: 'local-assistant-api',
        apply: 'serve',
        configureServer(server) {
          server.middlewares.use('/api/assistant', (req, res, next) => {
            handleAssistantRequest(req, res).catch(next);
          });
        },
      },
      // Single-source multipage SEO HTML generator (dev middleware + dist build emitter)
      {
        name: 'multipage-static-seo',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            const rawUrl = req.url?.split('?')[0] ?? '/';
            if (
              req.method !== 'GET' ||
              rawUrl.startsWith('/@') ||
              rawUrl.startsWith('/src/') ||
              rawUrl.startsWith('/node_modules/') ||
              rawUrl.startsWith('/assets/') ||
              rawUrl.startsWith('/api/') ||
              path.extname(rawUrl) !== ''
            ) {
              next();
              return;
            }

            const accept = req.headers.accept ?? '';
            if (!accept.includes('text/html') && !accept.includes('*/*')) {
              next();
              return;
            }

            try {
              const templatePath = path.resolve(__dirname, 'index.html');
              const baseTemplate = fs.readFileSync(templatePath, 'utf8');
              const {routeId, locale} = resolveRouteFromPath(rawUrl);
              const injected =
                routeId === 'notFound'
                  ? injectNotFoundSeoIntoHtml(
                      baseTemplate,
                      locale,
                      CANONICAL_DOMAIN_PLACEHOLDER,
                    )
                  : injectRouteSeoIntoHtml(
                      baseTemplate,
                      routeId,
                      locale,
                      CANONICAL_DOMAIN_PLACEHOLDER,
                    );
              const transformed = await server.transformIndexHtml(rawUrl, injected);
              res.statusCode = routeId === 'notFound' ? 404 : 200;
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.end(transformed);
            } catch (error) {
              next(error as Error);
            }
          });
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const rootHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(rootHtmlPath)) return;

          const baseTemplate = fs.readFileSync(rootHtmlPath, 'utf8');

          for (const routeId of ROUTE_IDS) {
            for (const locale of ['es-ES', 'en'] as const) {
              const routePath = ROUTE_PATHS[routeId][locale];
              const html = injectRouteSeoIntoHtml(
                baseTemplate,
                routeId,
                locale,
                CANONICAL_DOMAIN_PLACEHOLDER,
              );
              const targetFile =
                routePath === '/'
                  ? rootHtmlPath
                  : path.join(distDir, routePath.replace(/^\/|\/$/g, ''), 'index.html');

              fs.mkdirSync(path.dirname(targetFile), {recursive: true});
              fs.writeFileSync(targetFile, html, 'utf8');
            }
          }

          // Emit dedicated Spanish & English static 404 pages for hosting providers
          for (const locale of ['es-ES', 'en'] as const) {
            const targetFile = path.join(
              distDir,
              NOT_FOUND_PATHS[locale].replace(/^\/+/, ''),
            );
            const html404 = injectNotFoundSeoIntoHtml(
              baseTemplate,
              locale,
              CANONICAL_DOMAIN_PLACEHOLDER,
            );
            fs.mkdirSync(path.dirname(targetFile), {recursive: true});
            fs.writeFileSync(targetFile, html404, 'utf8');
          }

          fs.writeFileSync(
            path.join(distDir, 'sitemap.xml'),
            buildSitemapXml(CANONICAL_DOMAIN_PLACEHOLDER),
            'utf8',
          );
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
