import { HeartIcon, PulseIcon, type IconComponent } from '../../../../components/ui/icons';
import type { ServiceCategory } from '../../../../data/services';

export interface JumpCard {
  category: ServiceCategory;
  title: string;
  Icon: IconComponent;
  /** Pastel behind the arrow (global .tone-*) */
  tone: 'mint' | 'peach';
}

/** The hero's two "jump to a category" cards (count and doctor come from the data). */
export const JUMP_CARDS: readonly JumpCard[] = [
  { category: 'surgical', title: 'Surgical services', Icon: PulseIcon, tone: 'mint' },
  { category: 'paediatric', title: 'Paediatric services', Icon: HeartIcon, tone: 'peach' },
];
