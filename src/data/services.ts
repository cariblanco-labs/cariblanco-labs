import { getMessages, type Locale } from '@/i18n';
import { localizePath, routes } from '@/i18n/paths';

/** Every service, in the order it is shown. Copy lives in `src/i18n`. */
export const serviceIds = ['sitio', 'nfc', 'lealtad', 'reservas', 'tienda', 'marketing'] as const;

export type ServiceId = (typeof serviceIds)[number];

/** Announced, but not ready to sell yet. Take a service out when it launches. */
const comingSoon: readonly ServiceId[] = ['tienda'];

interface Service {
  readonly id: ServiceId;
  /** Its section on the services page. */
  readonly href: string;
  readonly name: string;
  /** What it is, in one sentence: the caption of its drawing and its JSON-LD description. */
  readonly summary: string;
  /** How it helps the owner, in one line. */
  readonly purpose: string;
  readonly includes: readonly string[];
  /** What the owner sees on their own screen; empty when there is none. */
  readonly panel: readonly string[];
  /** Third-party costs, on top of our price. */
  readonly separate: readonly string[];
  readonly soon: boolean;
}

export function getServices(locale: Locale): readonly Service[] {
  const copy = getMessages(locale).services.items;
  const page = localizePath(routes.servicios, locale);
  return serviceIds.map((id) => ({ id, href: `${page}#${id}`, soon: comingSoon.includes(id), ...copy[id] }));
}
