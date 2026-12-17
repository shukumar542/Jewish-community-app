import { fatherSection, locationDetailsSection, textField } from './shared-sections';
import { EventFormSchema } from './types';

export const shalomZacharBrisSchema: EventFormSchema = {
  category: 'zucherVachNacht',
  title: 'Zucher-Vochnocht',
  sections: [
    fatherSection,
    locationDetailsSection({
      title: 'Zucher Venue',
      timeKey: 'morningPrayerTime',
      timeLabel: 'Morning Prayer Time',
    }),
    {
      title: 'Bris Venue',
      fields: [textField('brisAddress', 'Bris Address', 'e.g. Main Shul, 123 Main St')],
    },
  ],
};
