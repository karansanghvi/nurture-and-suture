import {
  SyringeIcon, PulseIcon, ChildIcon, StethoscopeIcon,
  type IconComponent,
} from '../../../../components/ui/icons';

export type Accent = 'teal' | 'coral';

export const ROTATING_WORDS: ReadonlyArray<{ text: string; accent: Accent }> = [
  { text: 'surgery', accent: 'teal' },
  { text: 'paediatrics', accent: 'coral' },
  { text: 'laparoscopy', accent: 'teal' },
  { text: 'vaccines', accent: 'coral' },
  { text: 'surgery', accent: 'teal' }, // repeat of the first: makes the loop seamless
];

export type OrbitPosition = 'top' | 'right' | 'bottom' | 'left';

export const ORBIT_BADGES: ReadonlyArray<{
  position: OrbitPosition;
  Icon: IconComponent;
  tone: 'white' | 'peach' | 'butter' | 'blue';
}> = [
  { position: 'top',    Icon: SyringeIcon,     tone: 'white' },
  { position: 'right',  Icon: PulseIcon,       tone: 'peach' },
  { position: 'bottom', Icon: ChildIcon,       tone: 'butter' },
  { position: 'left',   Icon: StethoscopeIcon, tone: 'blue' },
];

export const TWINKLES: ReadonlyArray<{ id: string; tone: 'aqua' | 'coral' | 'amber' }> = [
  { id: 'tw1', tone: 'aqua' },
  { id: 'tw2', tone: 'coral' },
  { id: 'tw3', tone: 'amber' },
  { id: 'tw4', tone: 'aqua' },
];