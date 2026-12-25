import type { ServiceCategory } from '../../data/services';

/** Global pastel class per category (tiles, pills, number badges on a service page). */
export const TONE_CLASS: Record<ServiceCategory, 'tone-mint' | 'tone-peach'> = {
  surgical: 'tone-mint',
  paediatric: 'tone-peach',
};
