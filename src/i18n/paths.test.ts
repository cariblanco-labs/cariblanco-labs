import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import {
  crossSlugRedirects,
  localeRedirect,
  localizePath,
  pageKeyFromSlug,
  routes,
  switchLocalePath,
} from './paths';

describe('localizePath', () => {
  it('prefixes home with the locale', () => {
    assert.equal(localizePath(routes.home, 'es'), '/es/');
    assert.equal(localizePath(routes.home, 'en'), '/en/');
  });

  it('uses English slugs on English pages', () => {
    assert.equal(localizePath(routes.servicios, 'en'), '/en/services/');
    assert.equal(localizePath(routes.nosotros, 'en'), '/en/about/');
    assert.equal(localizePath(routes.contacto, 'en'), '/en/contact/');
    assert.equal(localizePath(routes.privacidad, 'en'), '/en/privacy/');
  });

  it('keeps Spanish slugs on Spanish pages', () => {
    assert.equal(localizePath(routes.servicios, 'es'), '/es/servicios/');
    assert.equal(localizePath('/services/', 'es'), '/es/servicios/');
  });
});

describe('switchLocalePath', () => {
  it('maps a Spanish services URL to the English slug', () => {
    assert.equal(switchLocalePath('/es/servicios/', 'en'), '/en/services/');
  });

  it('maps an English contact URL back to Spanish', () => {
    assert.equal(switchLocalePath('/en/contact/', 'es'), '/es/contacto/');
  });
});

describe('localeRedirect', () => {
  it('sends / to the preferred locale', () => {
    assert.equal(localeRedirect('/', 'en'), '/en/');
    assert.equal(localeRedirect('/', 'es'), '/es/');
  });

  it('sends unprefixed legacy URLs to the preferred locale slug', () => {
    assert.equal(localeRedirect('/servicios', 'en'), '/en/services/');
    assert.equal(localeRedirect('/services/', 'es'), '/es/servicios/');
  });

  it('corrects English pages that still use a Spanish slug', () => {
    assert.equal(localeRedirect('/en/servicios/', 'en'), '/en/services/');
    assert.equal(localeRedirect('/es/about', 'es'), '/es/nosotros/');
  });

  it('adds the trailing slash to known pages only', () => {
    assert.equal(localeRedirect('/es', 'en'), '/es/');
    assert.equal(localeRedirect('/en/services', 'es'), '/en/services/');
    assert.equal(localeRedirect('/es/nope', 'es'), null);
    assert.equal(localeRedirect('/nope', 'es'), null);
  });

  it('sends removed pages to the page that covers them now, in one hop', () => {
    assert.equal(localeRedirect('/es/automatizacion/', 'en'), '/es/servicios/');
    assert.equal(localeRedirect('/en/automation', 'es'), '/en/services/');
    assert.equal(localeRedirect('/es/proceso/', 'en'), '/es/');
    assert.equal(localeRedirect('/en/process/', 'es'), '/en/');
    assert.equal(localeRedirect('/proceso', 'en'), '/en/');
  });

  it('never redirects to a URL that redirects again', () => {
    const slugs = ['', 'servicios', 'services', 'about', 'proceso', 'process', 'automatizacion', 'automation'];
    for (const prefix of ['', '/es', '/en']) {
      for (const slug of slugs) {
        for (const end of ['', '/']) {
          const target = localeRedirect(`${prefix}/${slug}${end}`, 'en');
          if (target !== null) assert.equal(localeRedirect(target, 'es'), null, target);
        }
      }
    }
  });

  it('leaves canonical localized paths alone', () => {
    assert.equal(localeRedirect('/en/services/', 'es'), null);
    assert.equal(localeRedirect('/es/contacto/', 'en'), null);
  });
});

describe('pageKeyFromSlug', () => {
  it('recognizes both language slugs', () => {
    assert.equal(pageKeyFromSlug('/servicios/'), 'servicios');
    assert.equal(pageKeyFromSlug('/services/'), 'servicios');
    assert.equal(pageKeyFromSlug('/unknown/'), null);
  });

  it('has no page for the removed automation and process pages', () => {
    for (const slug of ['/automatizacion/', '/automation/', '/proceso/', '/process/']) {
      assert.equal(pageKeyFromSlug(slug), null);
    }
  });
});

describe('build-time redirects', () => {
  it('only maps prefixed wrong-language slugs in astro.config', () => {
    const redirects = crossSlugRedirects();
    assert.equal(redirects['/en/servicios'], '/en/services/');
    assert.equal(redirects['/es/about'], '/es/nosotros/');
    assert.equal(redirects['/services'], undefined);
    assert.equal(redirects['/servicios'], undefined);
  });
});
