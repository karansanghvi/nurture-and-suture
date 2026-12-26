import { CLINIC_FACTS, DOCTORS } from '../../../../data/clinic';
import { SERVICES } from '../../../../data/services';
import { programsCountLabel } from '../../../../data/programs';

export interface Stat {
  value: string | number;
  label: string;
  tone: 'teal' | 'coral';
  /** Put the label first in the DOM (still shown under the number), so screen
      readers say "Caring for families since 2001", not "2001 Caring for families since". */
  labelFirst?: boolean;
}

export const STATS: readonly Stat[] = [
  { value: CLINIC_FACTS.since, label: 'Caring for families since', tone: 'teal', labelFirst: true },
  { value: DOCTORS.length, label: 'Senior specialists', tone: 'coral' },
  { value: SERVICES.length, label: 'Surgical & paediatric services', tone: 'teal' },
  { value: programsCountLabel, label: 'Community health programs', tone: 'coral' },
];
