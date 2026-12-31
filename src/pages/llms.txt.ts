import type { APIRoute } from 'astro';
import { getServices } from '@/data/services';
import { formatWhatsapp, site as business } from '@/data/site';
import { getMessages, locales, localizePath, routes, type Locale } from '@/i18n';

/**
 * A plain-text summary for AI tools (https://llmstxt.org), built from the
 * same dictionaries as the pages so it cannot say anything they do not.
 */
function section(locale: Locale, origin: URL): string[] {
  const t = getMessages(locale);
  const link = (label: string, href: string, note: string): string =>
    `- [${label}](${new URL(href, origin).href}): ${note}`;

  return [
    `## ${locale === 'es' ? t.nav.languageEs : t.nav.languageEn}`,
    '',
    t.pages.nosotros.description,
    '',
    link(t.nav.home, localizePath(routes.home, locale), t.meta.siteDescription),
    ...getServices(locale).map((service) => link(service.name, service.href, service.soon ? `${t.services.soon}. ${service.summary}` : service.summary)),
    link(t.nav.items.nosotros.label, localizePath(routes.nosotros, locale), t.nav.items.nosotros.summary),
    link(t.nav.items.contacto.label, localizePath(routes.contacto, locale), t.pages.contacto.description),
    link(t.footer.privacy, localizePath(routes.privacidad, locale), t.privacy.description),
    '',
  ];
}

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error('`site` must be set in astro.config.ts to generate llms.txt.');
  }

  const { email, whatsappNumber } = business.contact;
  const contact = [email, whatsappNumber && `WhatsApp ${formatWhatsapp(whatsappNumber)}`].filter(Boolean);
  const body = [
    `# ${business.name}`,
    '',
    `> ${getMessages('en').meta.siteDescription}`,
    '',
    ...(contact.length > 0 ? [contact.join(' · '), ''] : []),
    ...locales.flatMap((locale) => section(locale, site)),
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
