/**
 * Business facts used across the site (metadata, structured data, footer,
 * calls to action). Anything marked TODO is unknown and must be confirmed
 * with the business before launch. Components treat `null` as "not
 * configured" and omit the corresponding UI rather than showing a fake value.
 *
 * User-facing sentences live in `src/i18n`. This file keeps names, IDs, and
 * contact fields that do not change with language.
 */

export interface ContactInfo {
  /** Public contact email, confirmed by the business. */
  readonly email: string | null;
  /** Where privacy questions go (the privacy page). The company's shared Google account. */
  readonly privacyEmail: string;
  /**
   * Unused for UI. Opening hours belong in `src/i18n` as `contact.hoursValue`.
   * TODO(business): confirm response/opening hours, then set hoursValue in both languages.
   */
  readonly hours: string | null;
}

export interface SocialLinks {
  /** TODO(business): confirm public profile URLs, or leave null to hide. */
  readonly linkedin: string | null;
  readonly instagram: string | null;
  readonly facebook: string | null;
}

export interface Founder {
  readonly name: string;
  /** University the founder graduated from (official name, any language). */
  readonly alumniOf?: string;
}

export interface SiteConfig {
  readonly name: string;
  /**
   * Registered legal name, shown on the privacy page.
   * TODO(business): confirm the legal entity name, or leave null to hide.
   */
  readonly legalName: string | null;
  /** ISO 3166-1 alpha-2. */
  readonly country: 'CR';
  /** In the order they are named on the site. */
  readonly founders: readonly Founder[];
  readonly contact: ContactInfo;
  readonly social: SocialLinks;
}

export const site: SiteConfig = {
  name: 'Cariblanco Labs',
  legalName: null,
  country: 'CR',
  founders: [
    { name: 'Erick Alpízar Prendas', alumniOf: 'Tecnológico de Costa Rica' },
    { name: 'Ernesto Pocasangre', alumniOf: 'Tecnológico de Costa Rica' },
  ],
  contact: {
    email: 'cariblancolabs@cariblanco.com',
    privacyEmail: 'cariblancolabs@gmail.com',
    hours: null,
  },
  social: {
    linkedin: null,
    instagram: null,
    facebook: null,
  },
};
