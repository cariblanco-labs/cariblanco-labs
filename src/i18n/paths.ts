import { isLocale, type Locale } from './locales';

/** Route keys. Spanish slugs are the code names; English has its own public slugs. */
export const routes = {
  home: '/',
  servicios: '/servicios/',
  nosotros: '/nosotros/',
  contacto: '/contacto/',
  privacidad: '/privacidad/',
} as const;

export type RouteKey = keyof typeof routes;

/** Every route except home: the pages served from `src/pages/[locale]/[slug].astro`. */
export type PageKey = Exclude<RouteKey, 'home'>;

/** Public pathname per locale, including trailing slash. */
export const routeSlugs: Record<PageKey, Record<Locale, string>> = {
  servicios: { es: '/servicios/', en: '/services/' },
  nosotros: { es: '/nosotros/', en: '/about/' },
  contacto: { es: '/contacto/', en: '/contact/' },
  privacidad: { es: '/privacidad/', en: '/privacy/' },
};

/** Slugs of removed pages, and the page that covers their content now. */
const retiredSlugs: Readonly<Record<string, RouteKey>> = {
  '/automatizacion/': 'servicios',
  '/automation/': 'servicios',
  '/proceso/': 'home',
  '/process/': 'home',
};

const LOCALE_PREFIX = /^\/(es|en)(?=\/|$)/;

const slugToKey = new Map<string, PageKey>();
for (const key of Object.keys(routeSlugs) as PageKey[]) {
  for (const locale of ['es', 'en'] as const) {
    slugToKey.set(routeSlugs[key][locale], key);
  }
}

export function pageKeyFromSlug(unprefixed: string): PageKey | null {
  return slugToKey.get(unprefixed) ?? null;
}

/** Path without `/es` or `/en`, always starting with `/`. */
export function stripLocale(pathname: string): string {
  const [path] = pathname.split('#');
  const stripped = (path ?? '/').replace(LOCALE_PREFIX, '');
  if (stripped === '' || stripped === '/') return '/';
  return stripped.endsWith('/') || stripped.includes('.') ? stripped : `${stripped}/`;
}

function localeFromPathname(pathname: string): Locale | null {
  const match = pathname.match(LOCALE_PREFIX);
  return match && isLocale(match[1]) ? match[1] : null;
}

/** Locale-prefixed path, using the slug that belongs to that language. */
export function localizePath(path: string, locale: Locale): string {
  const clean = stripLocale(path);
  if (clean === '/') return `/${locale}/`;
  const key = pageKeyFromSlug(clean);
  const slug = key ? routeSlugs[key][locale] : clean.startsWith('/') ? clean : `/${clean}`;
  return `/${locale}${slug}`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  return localizePath(pathname, target);
}

/** `/`, by any of its names. */
export function isRoot(pathname: string): boolean {
  return pathname === '/' || pathname === '' || pathname === '/index.html';
}

/**
 * If this pathname should not be served as-is, the canonical path to send
 * the visitor to. `preferred` is used for `/` and unprefixed legacy URLs.
 */
export function localeRedirect(pathname: string, preferred: Locale): string | null {
  const [path] = pathname.split('#');
  const current = path ?? '/';

  if (isRoot(current)) {
    return `/${preferred}/`;
  }

  const locale = localeFromPathname(current) ?? preferred;
  const slug = stripLocale(current);
  const retired = retiredSlugs[slug];
  if (retired !== undefined) return localizePath(routes[retired], locale);
  if (slug !== '/' && pageKeyFromSlug(slug) === null) return null;

  // Also adds a missing trailing slash, so it is a 301 here rather than the
  // temporary 307 the static assets would answer with.
  const canonical = localizePath(slug, locale);
  return current === canonical ? null : canonical;
}

/** Prefixed but wrong-language slugs, e.g. `/en/servicios/` → `/en/services/`. */
export function crossSlugRedirects(): Record<string, string> {
  const redirects: Record<string, string> = {};
  for (const locale of ['es', 'en'] as const) {
    for (const key of Object.keys(routeSlugs) as PageKey[]) {
      for (const other of ['es', 'en'] as const) {
        if (other === locale) continue;
        const wrong = `/${locale}${routeSlugs[key][other]}`.replace(/\/$/, '');
        const right = localizePath(routeSlugs[key][locale], locale);
        if (`${wrong}/` !== right) {
          redirects[wrong] = right;
        }
      }
    }
  }
  return redirects;
}
