import { textField } from './shared-sections';
import { EventFormSchema } from './types';

export const matchmakingSchema: EventFormSchema = {
  category: 'shidduch',
  title: 'Shidduch',
  sections: [
    {
      title: 'Choson',
      fields: [
        textField('chosonsName', "Choson's Name", 'e.g. Yisroel Green', true),
        textField('groomFathersName', "Father's Name", 'e.g. Rabbi Moshe Green'),
        textField('groomSon', 'Ben R’', 'e.g. Rabbi Shimon Green'),
        textField('groomSonInLaw', 'Chasan R’', 'e.g. Rabbi Yosef Friedman'),
      ],
    },
    {
      title: 'Kallah',
      fields: [
        textField('bridesName', "Kallah's Name", 'e.g. Sara Lefkowitz', true),
        textField('brideFathersName', "Father's Name", 'e.g. Rabbi Boruch Lefkowitz'),
        textField('brideSonOfRabbi', 'Ben R’', 'e.g. Rabbi Alter Lefkowitz'),
        textField('brideSonInLawOfRabbi', 'Chasan R’', 'e.g. Rabbi Chaim Weiss'),
      ],
    },
    {
      title: 'Shadchen & Date',
      fields: [
        textField('matchmakerName', 'Shadchen', 'e.g. Reb Aaron Klein'),
        { key: 'date', label: 'Date', type: 'date', required: true },
        { key: 'time', label: 'Time', type: 'time' },
      ],
    },
  ],
};
