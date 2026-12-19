import { getMessages, type Locale } from '@/i18n';
import { localizePath, routes } from '@/i18n/paths';

/** Every service, in the order it is shown. Copy lives in `src/i18n`. */
export const serviceIds = ['sitio', 'lealtad', 'reservas', 'tienda', 'marketing'] as const;

export type ServiceId = (typeof serviceIds)[number];

interface Service {
  readonly id: ServiceId;
  /** Its section on the services page. */
  readonly href: string;
  readonly name: string;
  /** What it is, in one sentence: the caption of its drawing and its JSON-LD description. */
  readonly summary: string;
  /** What it is for, said right under the name. */
  readonly purpose: string;
  /** Who it is for. */
  readonly support: string;
  readonly includes: readonly string[];
  /** Third-party costs the client pays directly, in their own name. */
  readonly separate: readonly string[];
}

export function getServices(locale: Locale): readonly Service[] {
  const copy = getMessages(locale).services.items;
  const page = localizePath(routes.servicios, locale);
  return serviceIds.map((id) => ({ id, href: `${page}#${id}`, ...copy[id] }));
}
