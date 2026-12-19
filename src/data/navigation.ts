import { getMessages, type Locale } from '@/i18n';
import { defaultLocale, locales } from '@/i18n/locales';
import { localizePath, routes, stripLocale } from '@/i18n/paths';
import { getServices } from './services';

/** True when `currentPath` is the item's page, ignoring locale prefix and trailing slash. */
export function isCurrentPage(itemHref: string, currentPath: string): boolean {
  const normalize = (path: string): string => {
    const stripped = stripLocale(path);
    return stripped === '/' ? stripped : stripped.replace(/\/+$/, '');
  };
  return normalize(itemHref) === normalize(currentPath);
}

interface NavLink {
  readonly label: string;
  readonly href: string;
}

interface NavItem extends NavLink {
  /** One line about the page, for the mobile menu. */
  readonly summary?: string;
  /** Sections worth a link of their own; the mobile menu lists them under the page. */
  readonly sections?: readonly NavLink[];
}

/** The pages in the header, the mobile menu and the footer, in order. */
export function primaryNav(locale: Locale): readonly NavItem[] {
  const { servicios, nosotros, contacto } = getMessages(locale).nav.items;
  return [
    {
      ...servicios,
      href: localizePath(routes.servicios, locale),
      sections: getServices(locale).map(({ name, href }) => ({ label: name, href })),
    },
    { ...nosotros, href: localizePath(routes.nosotros, locale) },
    { ...contacto, href: localizePath(routes.contacto, locale) },
  ];
}

export function localeAlternates(pathname: string): { locale: Locale; href: string }[] {
  const path = stripLocale(pathname);
  return locales.map((locale) => ({ locale, href: localizePath(path, locale) }));
}

export function xDefaultHref(pathname: string): string {
  return localizePath(stripLocale(pathname), defaultLocale);
}
