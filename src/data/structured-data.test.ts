import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import { getMessages } from '@/i18n';
import { businessJsonLd, faqJsonLd, servicesJsonLd } from './structured-data';

/** The whole offer, in the order the business presents it. */
const offer = {
  es: ['Páginas web', 'Tarjetas NFC', 'Tarjetas de lealtad', 'Sistema de reservas', 'Tienda en línea', 'Marketing'],
  en: ['Websites', 'NFC cards', 'Loyalty cards', 'Booking system', 'Online store', 'Marketing'],
};

describe('businessJsonLd', () => {
  it('is an Organization, with no address or rating the site does not state', () => {
    const site = new URL('https://cariblancolabs.com');
    const data = businessJsonLd(site, new URL('/og.jpg', site), 'es');
    assert.equal(data['@type'], 'Organization');
    for (const key of ['address', 'aggregateRating', 'review', 'priceRange']) assert.equal(key in data, false);
  });
});

describe('faqJsonLd', () => {
  it('repeats the visible questions and answers word for word', () => {
    const items = faqJsonLd('en')['mainEntity'] as Array<{ name: string; acceptedAnswer: { text: string } }>;
    assert.deepEqual(
      items.map((item) => ({ q: item.name, a: item.acceptedAnswer.text })),
      getMessages('en').services.faq,
    );
  });
});

describe('servicesJsonLd', () => {
  for (const locale of ['es', 'en'] as const) {
    const catalog = servicesJsonLd(new URL('https://cariblancolabs.com'), locale);
    const items = catalog['itemListElement'] as Array<Record<string, unknown>>;

    it(`lists exactly the services offered, in order (${locale})`, () => {
      assert.deepEqual(items.map((item) => item['name']), offer[locale]);
      assert.deepEqual(items.map((item) => item['position']), [1, 2, 3, 4, 5, 6]);
    });

    it(`says which services are not ready yet (${locale})`, () => {
      const soon = getMessages(locale).services.soon;
      const marked = items.filter((item) => (item['description'] as string).startsWith(soon));
      assert.deepEqual(marked.map((item) => item['name']), [getMessages(locale).services.items.tienda.name]);
    });

    it(`links each service to its section, without a price (${locale})`, () => {
      const page = locale === 'es' ? '/es/servicios/' : '/en/services/';
      for (const item of items) {
        assert.equal(item['@type'], 'Service');
        assert.equal('price' in item, false);
        assert.equal('priceSpecification' in item, false);
        assert.ok((item['url'] as string).startsWith(`https://cariblancolabs.com${page}#`));
      }
    });
  }
});
