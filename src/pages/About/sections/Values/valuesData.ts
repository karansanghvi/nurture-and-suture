import { ChatIcon, HeartIcon, PulseIcon, UsersIcon, type IconComponent } from '../../../../components/ui/icons';
import { CLINIC_FACTS } from '../../../../data/clinic';

export type ValueTone = 'mint' | 'peach' | 'blue' | 'butter';

export interface Value {
  Icon: IconComponent;
  tone: ValueTone;
  title: string;
  text: string;
}

export const VALUES: readonly Value[] = [
  {
    Icon: HeartIcon,
    tone: 'mint',
    title: 'Care comes first',
    text: "Every visit begins with listening, whether it's a dressing or a major surgery.",
  },
  {
    Icon: ChatIcon,
    tone: 'peach',
    title: 'Explained, not rushed',
    text: "Treatments and vaccines are explained before they're given.",
  },
  {
    Icon: PulseIcon,
    tone: 'blue',
    title: 'Gentle techniques',
    text: 'Minimal-access surgery for smaller scars and faster recovery.',
  },
  {
    Icon: UsersIcon,
    tone: 'butter',
    title: 'Community first',
    text: `${CLINIC_FACTS.communityEvents} health camps, talks and vaccine drives across Mumbai.`,
  },
];
