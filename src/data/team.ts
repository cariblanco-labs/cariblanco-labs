/**
 * The people on the about page, in order. Today that is the founders, who
 * live in `site.founders`. When someone joins, append them to the list
 * `getTeam` returns: the portrait grid makes room for any number.
 */
import type { ImageMetadata } from 'astro';
import erick from '@/assets/images/founders/erick.webp';
import ernesto from '@/assets/images/founders/ernesto.webp';
import { getMessages, type Locale } from '@/i18n';
import { site } from './site';

interface TeamMember {
  readonly name: string;
  /** Shown one per line: position, profession, university. */
  readonly details: readonly string[];
  readonly photo: ImageMetadata | undefined;
}

const photos: Record<string, ImageMetadata> = {
  'Erick Alpízar Prendas': erick,
  'Ernesto Pocasangre': ernesto,
};

export function getTeam(locale: Locale): readonly TeamMember[] {
  const { meta } = getMessages(locale);

  return site.founders.map(({ name, alumniOf }, index) => ({
    name,
    details: [
      ...(meta.founderJobTitles[index] ?? meta.founderJobTitle).split(' · '),
      ...(alumniOf ? [alumniOf] : []),
    ],
    photo: photos[name],
  }));
}
