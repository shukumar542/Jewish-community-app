import { fatherSection, locationDetailsSection } from './shared-sections';
import { EventFormSchema } from './types';

export const shalomZacharSchema: EventFormSchema = {
  category: 'shalom-zachar',
  title: 'Zocher',
  sections: [
    fatherSection,
    locationDetailsSection({ whoseHousePlaceholder: 'e.g. Home of the grandparents' }),
  ],
};
