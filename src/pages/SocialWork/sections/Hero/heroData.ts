import { MEDIA_CHANNELS } from '../../../../data/clinic';
import { DONATIONS, mrDriveCount } from '../../../../data/socialWork';

export interface StatTile {
  /** Shown big */
  value: string | number;
  /** Read by screen readers instead of `value`, when it's an abbreviation */
  spokenValue?: string;
  label: string;
  tone: 'teal' | 'peach' | 'butter' | 'blue';
}

// The PPE donation is the one with a kit count.
const ppeKits = DONATIONS.find((d) => 'kits' in d)?.kits;

/** Hero stat tiles, in order. Each reads as a phrase: "4 MR vaccine drives". */
export const STAT_TILES: readonly StatTile[] = [
  { value: mrDriveCount, label: 'MR vaccine drives', tone: 'teal' },
  { value: 'Govt.', spokenValue: 'Government', label: 'MR vaccine campaign centre', tone: 'peach' },
  ...(ppeKits ? [{ value: ppeKits, label: 'PPE kits donated during COVID', tone: 'butter' } as const] : []),
  { value: MEDIA_CHANNELS.length, label: 'national TV channels', tone: 'blue' },
];

/** Jump links to the sections below (the ids are set on the sections). */
export const JUMP_LINKS = [
  { to: '#vaccines', label: 'Vaccine drives' },
  { to: '#donations', label: 'Donations' },
  { to: '#media', label: 'Media' },
] as const;
