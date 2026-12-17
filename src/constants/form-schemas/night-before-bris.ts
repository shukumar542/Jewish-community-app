import { fatherSection, locationDetailsSection } from './shared-sections';
import { EventFormSchema } from './types';

export const nightBeforeBrisSchema: EventFormSchema = {
  category: 'vachNacht',
  title: 'Voch Nocht',
  sections: [
    fatherSection,
    locationDetailsSection({
      title: 'Voch Nocht Venue',
      timeKey: 'morningPrayerTime',
      timeLabel: 'Morning Prayer Time',
    }),
  ],
};
