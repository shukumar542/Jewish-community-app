import { fatherSection, locationDetailsSection } from './shared-sections';
import { EventFormSchema } from './types';

export const kiddushSchema: EventFormSchema = {
  category: 'kiddush',
  title: 'Kiddush',
  sections: [
    fatherSection,
    locationDetailsSection({
      timeKey: 'morningPrayerTime',
      timeLabel: 'Morning Prayer Time',
    }),
  ],
};
