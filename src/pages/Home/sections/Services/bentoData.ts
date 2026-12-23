import {
  SyringeIcon,
  VeinsIcon,
  AllergyIcon,
  PlusCircleIcon,
  type IconComponent,
} from '../../../../components/ui/icons';
import { servicePath, servicesListPath } from '../../../../data/services';

export type TileTone = 'butter' | 'mint' | 'blue' | 'peach';

export interface ServiceTile {
  title: string;
  subtitle: string;
  /** Link target: a service's detail page (servicePath, typo-safe) or a filtered list */
  to: string;
  Icon: IconComponent;
  tone: TileTone;
}

export const SERVICE_TILES: ReadonlyArray<ServiceTile> = [
  { title: 'Childhood vaccination', subtitle: 'As per IAP recommendations', to: servicePath('childhood-vaccination'), Icon: SyringeIcon, tone: 'butter' },
  { title: 'Varicose veins', subtitle: 'Conservative, laser & surgical', to: servicePath('varicose-veins'), Icon: VeinsIcon, tone: 'mint' },
  { title: 'Allergy & asthma', subtitle: 'Skin, breathing & tummy', to: servicePath('paediatric-allergy-asthma'), Icon: AllergyIcon, tone: 'blue' },
  { title: 'Thyroid & hernia', subtitle: 'Open & key-hole surgery', to: servicesListPath('surgical') /* covers two services */, Icon: PlusCircleIcon, tone: 'peach' },
];
