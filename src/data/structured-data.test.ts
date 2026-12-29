import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import { businessJsonLd, servicesJsonLd } from './structured-data';

/** The whole offer, in the order the business presents it. */
const offer = {
  es: ['Páginas web', 'Tarjetas de lealtad', 'Sistema de reservas', 'E-commerce', 'Marketing'],
  en: ['Webpage', 'Loyalty Cards', 'Reservation system', 'E-commerce', 'Marketing'],
};

describe('businessJsonLd', () => {
  for (const locale of ['es', 'en'] as const) {
    it(`offers email as the only way to reach the business (${locale})`, () => {
      const url = new URL('https://cariblancolabs.com');
      const business = businessJsonLd(url, url, locale);
      assert.equal(business['email'], 'cariblancolabs@gmail.com');
      assert.equal('telephone' in business, false);
      assert.equal('sameAs' in business, false);
    });
  }
});

describe('servicesJsonLd', () => {
  for (const locale of ['es', 'en'] as const) {
    const catalog = servicesJsonLd(new URL('https://cariblancolabs.com'), locale);
    const items = catalog['itemListElement'] as Array<Record<string, unknown>>;

    it(`lists exactly the services offered, in order (${locale})`, () => {
      assert.deepEqual(items.map((item) => item['name']), offer[locale]);
      assert.deepEqual(items.map((item) => item['position']), [1, 2, 3, 4, 5]);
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
