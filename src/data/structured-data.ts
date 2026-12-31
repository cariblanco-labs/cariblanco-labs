import { type Locale, getMessages } from '@/i18n';
import { localizePath, routes } from '@/i18n/paths';
import { getServices } from './services';
import { site } from './site';

const businessId = (siteUrl: URL): string => new URL('#business', siteUrl).href;

/**
 * JSON-LD for the business. Only facts we can verify are emitted; optional
 * contact fields are added when configured. No address is included until the
 * business confirms whether it has a public physical location.
 */
export function businessJsonLd(
  siteUrl: URL,
  ogImageUrl: URL,
  locale: Locale,
): Record<string, unknown> {
  const t = getMessages(locale);
  const home = new URL(localizePath(routes.home, locale), siteUrl).href;
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    // Not a LocalBusiness type: those need a public address.
    '@type': 'Organization',
    '@id': businessId(siteUrl),
    name: site.name,
    url: home,
    description: t.meta.siteDescription,
    image: ogImageUrl.href,
    areaServed: { '@type': 'Country', name: 'Costa Rica' },
    founder: site.founders.map((person, index) => ({
      '@type': 'Person',
      name: person.name,
      jobTitle: t.meta.founderJobTitles[index] ?? t.meta.founderJobTitle,
      ...(person.alumniOf ? { alumniOf: { '@type': 'CollegeOrUniversity', name: person.alumniOf } } : {}),
    })),
    knowsAbout: [...t.meta.knowsAbout],
  };

  if (site.contact.email !== null) data['email'] = site.contact.email;
  if (site.contact.whatsappNumber !== null) data['telephone'] = `+${site.contact.whatsappNumber}`;

  const sameAs = Object.values(site.social).filter((url): url is string => url !== null);
  if (sameAs.length > 0) data['sameAs'] = sameAs;

  return data;
}

export interface BreadcrumbCrumb {
  readonly name: string;
  readonly path: string;
}

/** BreadcrumbList for inner pages. Home is always the first crumb. */
export function breadcrumbJsonLd(
  siteUrl: URL,
  crumbs: readonly BreadcrumbCrumb[],
  locale: Locale,
): Record<string, unknown> {
  const home = new URL(localizePath(routes.home, locale), siteUrl).href;
  const itemListElement = [
    { '@type': 'ListItem', position: 1, name: site.name, item: home },
    ...crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 2,
      name: crumb.name,
      item: new URL(crumb.path, siteUrl).href,
    })),
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };
}

/**
 * The services as a catalog of Service entries offered by the business.
 * No prices: every job is scoped and quoted in writing.
 */
export function servicesJsonLd(siteUrl: URL, locale: Locale): Record<string, unknown> {
  const t = getMessages(locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: t.meta.servicesCatalogName,
    itemListElement: getServices(locale).map((service, index) => ({
      '@type': 'Service',
      name: service.name,
      description: service.soon ? `${t.services.soon}. ${service.summary}` : service.summary,
      url: new URL(service.href, siteUrl).href,
      position: index + 1,
      areaServed: { '@type': 'Country', name: 'Costa Rica' },
      provider: { '@type': 'Organization', '@id': businessId(siteUrl), name: site.name },
    })),
  };
}

/** The questions and answers shown on the services page, word for word. */
export function faqJsonLd(locale: Locale): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: getMessages(locale).services.faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

/** Escapes a JSON payload for safe inlining in a <script> element. */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
