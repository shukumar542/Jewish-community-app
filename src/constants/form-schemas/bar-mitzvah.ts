import { textField } from './shared-sections';
import { EventFormSchema } from './types';

export const barMitzvahSchema: EventFormSchema = {
  category: 'bar-mitzvah',
  title: 'Bar Mitzvah',
  sections: [
    {
      title: 'Bucher',
      fields: [textField('boysName', 'Name', 'e.g. Yitzchok Goldstein', true)],
    },
    {
      title: 'Father',
      fields: [
        textField('fathersName', 'Name', 'e.g. Rabbi Menachem Goldstein', true),
        textField('son', 'Ben R’', 'e.g. Rabbi Yisroel Goldstein'),
        textField('sonInLawOfRabbi', 'Chasan R’', 'e.g. Rabbi Chaim Weiss'),
      ],
    },
    {
      title: 'Venue',
      fields: [
        textField('synagogueVenue', 'Synagogue / Hall Name', 'e.g. Kiryas Joel Hall', true),
        { key: 'venueAddress', label: 'Address', type: 'location', placeholder: 'Full address', required: true },
        { key: 'date', label: 'Date', type: 'date', required: true },
        { key: 'serviceTime', label: 'Service Time', type: 'time' },
      ],
    },
  ],
};
