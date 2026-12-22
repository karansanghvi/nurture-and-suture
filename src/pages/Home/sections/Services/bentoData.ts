import {
  SyringeIcon,
  VeinsIcon,
  AllergyIcon,
  PlusCircleIcon,
  type IconComponent,
} from '../../../../components/ui/icons';

export type TileTone = 'butter' | 'mint' | 'blue' | 'peach';

export interface ServiceTile {
  title: string;
  subtitle: string;
  /** Route to the service's detail page */
  to: string;
  Icon: IconComponent;
  tone: TileTone;
}

export const SERVICE_TILES: ReadonlyArray<ServiceTile> = [
  { title: 'Childhood vaccination', subtitle: 'As per IAP recommendations', to: '/services/childhood-vaccination', Icon: SyringeIcon, tone: 'butter' },
  { title: 'Varicose veins', subtitle: 'Conservative, laser & surgical', to: '/services/varicose-veins', Icon: VeinsIcon, tone: 'mint' },
  { title: 'Allergy & asthma', subtitle: 'Skin, breathing & tummy', to: '/services/allergy-asthma', Icon: AllergyIcon, tone: 'blue' },
  { title: 'Thyroid & hernia', subtitle: 'Open & key-hole surgery', to: '/services/thyroid-hernia', Icon: PlusCircleIcon, tone: 'peach' },
];
