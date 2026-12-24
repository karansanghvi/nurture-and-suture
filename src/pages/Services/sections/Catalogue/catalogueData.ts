import { HOSPITALS } from '../../../../data/clinic';
import type { ServiceCategory } from '../../../../data/services';

/** A filter value: one category, or every service. ('all' is never written to the URL.) */
export type ServiceFilterValue = ServiceCategory | 'all';

/** Filter buttons, in order. */
export const FILTERS: readonly { value: ServiceFilterValue; label: string }[] = [
  { value: 'all', label: 'All services' },
  { value: 'surgical', label: 'Surgery' },
  { value: 'paediatric', label: 'Paediatrics' },
];

/** "A, B, C and D" (British style: no comma before "and"). */
const listFormat = new Intl.ListFormat('en-GB', { type: 'conjunction' });

/** Heading and intro of each category section (the eyebrow's doctor comes from DOCTORS). */
export const CATEGORY_COPY: Record<ServiceCategory, { titleStart: string; intro: string }> = {
  surgical: {
    titleStart: 'Surgical',
    // No trailing "hospitals": two of the names already end in "Hospital".
    intro: `Performed by experienced hands at ${listFormat.format(HOSPITALS)}.`,
  },
  paediatric: {
    titleStart: 'Paediatric',
    intro: 'Newborn, child and adolescent care, from first vaccines to teenage health.',
  },
};
