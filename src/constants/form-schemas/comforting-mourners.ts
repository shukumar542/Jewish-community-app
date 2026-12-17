import { textField } from './shared-sections';
import { EventFormSchema } from './types';

export const comfortingMournersSchema: EventFormSchema = {
  category: 'nichumAveilim',
  title: 'Nichum Aveilim',
  sections: [
    {
      title: 'Nifter',
      fields: [
        textField('nameOfDeceased', 'Name', 'e.g. Reb Yisroel ben Moshe', true),
        textField('relationToDeceased', 'Relation (Wife of / Son of / Daughter of)', 'e.g. Wife of Mr. Greenfeld'),
      ],
    },
    {
      title: 'Aveilim',
      fields: [
        {
          key: 'namesOfMourners',
          label: 'Aveilim',
          type: 'textarea',
          placeholder: 'e.g. Sons: Moshe, Avrum. Daughters: Gitty, Chayala',
        },
      ],
    },
    {
      title: 'Location',
      fields: [
        { key: 'shivaAddress', label: 'Address', type: 'location', placeholder: 'Shiva house address', required: true },
        { key: 'date', label: 'Date', type: 'date', required: true },
        { key: 'sittingUntil', label: 'Sitting Until', type: 'date', placeholder: 'Select date' },
      ],
    },
  ],
};
