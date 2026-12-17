import { groomSection, textField } from './shared-sections';
import { EventFormSchema } from './types';

export const aufrufSchema: EventFormSchema = {
  category: 'bavarfen',
  title: 'Bavarfen',
  sections: [
    groomSection,
    {
      title: 'Mechitunim',
      fields: [
        textField('parentInLaw1Name', "Choson's Father", 'e.g. Rabbi Boruch Lefkowitz'),
        textField('parentInLaw2Name', "Kallah's Father", 'e.g. Rabbi Alter Schwartz'),
      ],
    },
    {
      title: 'Venue',
      fields: [
        { key: 'address', label: 'Address', type: 'location', placeholder: 'Synagogue / house address', required: true },
        textField('whoseHouse', 'Location Description', "e.g. Father-in-law's house"),
        { key: 'date', label: 'Date', type: 'date', required: true },
        { key: 'morningPrayerTime', label: 'Morning Prayer Time', type: 'time' },
        textField('ladiesKiddush', "Ladies' Kiddush (optional)", 'e.g. Schwartz residence, 12:00 PM'),
      ],
    },
  ],
};
