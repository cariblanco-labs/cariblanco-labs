/**
 * The people on the about page, in order. Today that is the founders, who
 * live in `site.founders`. When someone joins, append them to the list
 * `getTeam` returns: the portrait grid makes room for any number.
 * Partners are not founders: they stay out of `site.founders` and its
 * structured data, and show in their own cards below them from `getPartners`.
 */
import type { ImageMetadata } from 'astro';
import erick from '@/assets/images/founders/erick.webp';
import ernesto from '@/assets/images/founders/ernesto.webp';
import jack from '@/assets/images/founders/jack-sam-cheang-v2.webp';
import { getMessages, type Locale } from '@/i18n';
import { site } from './site';

interface TeamMember {
  readonly name: string;
  /** Shown as bullets under the portrait. */
  readonly details: readonly string[];
  readonly photo: ImageMetadata | undefined;
}

const photos: Record<string, ImageMetadata> = {
  'Erick Alpízar Prendas': erick,
  'Ernesto Pocasangre': ernesto,
  'Jack Sam Cheang': jack,
};

/** Same order as `about.partnerDetails` in the messages. Append to add someone. */
const partners: readonly string[] = ['Jack Sam Cheang'];

export function getTeam(locale: Locale): readonly TeamMember[] {
  const { about } = getMessages(locale);

  return site.founders.map(({ name }, index) => ({
    name,
    details: about.founderDetails[index] ?? [],
    photo: photos[name],
  }));
}

export function getPartners(locale: Locale): readonly TeamMember[] {
  const { about } = getMessages(locale);

  return partners.map((name, index) => ({
    name,
    details: about.partnerDetails[index] ?? [],
    photo: photos[name],
  }));
}
