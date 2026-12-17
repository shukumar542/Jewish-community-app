import BarMitzvah from '@/assets/images/BarMitzvah.png';
import BavarfenShtreimel from '@/assets/images/BavarfenShtreimel.png';
import Bris from '@/assets/images/Bris.png';
import Chasunah from '@/assets/images/Chasunnah.png';
import Kiddish from '@/assets/images/Kiddish.png';
import NichumAveilim from '@/assets/images/NichumAveilim.png';
import PidyonHaben from '@/assets/images/PidyonHaben.png';
import ShabbosShevaBerachos from '@/assets/images/ShabbosShevaBerachos.png';
import ShevaBerachos from '@/assets/images/ShevaBerachos.png';
import Shidduch from '@/assets/images/Shidduch.png';
import Tenoyim from '@/assets/images/Tenoyim.png';
import Vochnocht from '@/assets/images/Vochnocht.png';
import Zucher from '@/assets/images/Zucher.png';
import ZucherVochnocht from '@/assets/images/ZucherVochnocht.png';
import type { ImageSourcePropType } from 'react-native';

export interface EventCategory {
  key: string;
  label: string;
  /** Exact category name the backend accepts for filtering */
  apiValue: string;
  icon: ImageSourcePropType;
}

export const eventCategories: EventCategory[] = [
  { key: 'chasunah', label: 'Chasunah', apiValue: 'Chasunah', icon: Chasunah },
  { key: 'shevaBroches', label: 'Sheva Brachos', apiValue: 'Sheva Brachos', icon: ShevaBerachos },
  { key: 'tenoyim', label: 'Tenoyim', apiValue: 'Tenoyim', icon: Tenoyim },
  { key: 'bar-mitzvah', label: 'Bar Mitzvah', apiValue: 'Bar Mitzvah', icon: BarMitzvah },
  { key: 'vachNacht', label: 'Vach Nacht', apiValue: 'Voch Nocht', icon: Vochnocht },
  { key: 'bris', label: 'Bris', apiValue: 'Bris', icon: Bris },
  { key: 'pidyonHaben', label: 'Pidyon Haben', apiValue: 'Pidyon Haben', icon: PidyonHaben },
  { key: 'shidduch', label: 'Shidduch', apiValue: 'Shidduch', icon: Shidduch },
  { key: 'nichumAveilim', label: 'Nichum Aveilim', apiValue: 'Nichum Aveilim', icon: NichumAveilim },
  { key: 'shalom-zachar', label: 'Shulem Zucher', apiValue: 'Zocher', icon: Zucher },
  { key: 'kiddush', label: 'Kiddish', apiValue: 'Kiddush', icon: Kiddish },
  { key: 'zucherVachNacht', label: 'Zucher Vach Nacht', apiValue: 'Zucher-Vochnocht', icon: ZucherVochnocht },
  { key: 'bavarfen', label: 'Bavarfen', apiValue: 'Bavarfen', icon: BavarfenShtreimel },
  { key: 'shabbosShevaBroches', label: 'Shabbos Sheva Broches', apiValue: 'Shabbos Sheva Brachos', icon: ShabbosShevaBerachos },
];