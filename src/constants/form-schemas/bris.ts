import { fatherSection, locationDetailsSection } from './shared-sections';
import { EventFormSchema } from './types';

export const brisSchema: EventFormSchema = {
  category: 'bris',
  title: 'Bris',
  sections: [
    fatherSection,
    locationDetailsSection({ whoseHousePlaceholder: 'e.g. Beis Medrash basement' }),
  ],
};
