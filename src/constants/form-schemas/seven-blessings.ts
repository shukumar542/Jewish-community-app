import { groomSection, parentInLawSection, venueDateSection } from './shared-sections';
import { EventFormSchema } from './types';

export const sevenBlessingsSchema: EventFormSchema = {
  category: 'shevaBroches',
  title: 'Sheva Brachos',
  sections: [
    groomSection,
    parentInLawSection(1),
    parentInLawSection(2, { son2Key: 'parentInLaw2SonOfRabbi' }),
    venueDateSection({ venuePlaceholder: 'e.g. Kiryas Joel Dining Room' }),
  ],
};
