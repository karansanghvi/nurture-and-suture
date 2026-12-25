import { CLINIC_FACTS } from '../../../../data/clinic';

export type ReasonTone = 'teal' | 'coral';

export interface Reason {
  title: string;
  text: string;
  tone: ReasonTone;
}

export const REASONS: ReadonlyArray<Reason> = [
  { title: 'Hospital-backed', text: 'Surgeries at Nanavati Max, Advanced, Criticare & BSES MG hospitals.', tone: 'teal' },
  // \u2011 = non-breaking hyphen: balanced wrapping would otherwise split "Minimal- / access".
  { title: 'Minimal\u2011access options', text: 'Laparoscopic, laser and stapler techniques for smaller scars.', tone: 'teal' },
  { title: 'Explained, not rushed', text: 'Every vaccine is explained, with a growth check at each visit.', tone: 'coral' },
  { title: CLINIC_FACTS.certification, text: 'A certified, fully equipped clinic with up-to-date technology.', tone: 'coral' },
];
