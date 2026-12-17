import { FormField, FormSection } from './types';

const text = (key: string, label: string, placeholder?: string, required?: boolean): FormField => ({
  key, label, type: 'text', placeholder, ...(required ? { required } : {}),
});

export const coverImageSection: FormSection = {
  title: '',
  fields: [{ key: 'coverImage', label: 'Choose a Cover Image', type: 'image' }],
};

/** Choson (groom) name — backend key `chosonsName` */
export const groomSection: FormSection = {
  title: 'Choson',
  fields: [text('chosonsName', 'Choson Name', 'e.g. David Cohen', true)],
};

/** Mechiten block used by Chasunah / Sheva Brachos / Tenoyim */
export const parentInLawSection = (
  number: 1 | 2,
  options?: { simple?: boolean; son2Key?: 'parentInLaw2Son' | 'parentInLaw2SonOfRabbi' }
): FormSection => {
  const name = text(
    `parentInLaw${number}FullName`,
    'Name',
    number === 1 ? 'e.g. Rabbi Boruch Lefkowitz' : 'e.g. Rabbi Alter Schwartz',
    true
  );
  if (options?.simple) return { title: `Mechiten #${number}`, fields: [name] };

  const sonKey =
    number === 1 ? 'parentInLaw1Son' : options?.son2Key ?? 'parentInLaw2Son';
  const sonInLawKey =
    number === 1 ? 'parentInLaw1SonInLaw' : 'parentInLaw2SonInLawOfRabbi';
  return {
    title: `Mechiten #${number}`,
    fields: [
      name,
      text(sonKey, 'Ben R’', number === 1 ? 'e.g. Rabbi Yisroel Lefkowitz' : 'e.g. Rabbi Shimon Schwartz'),
      text(sonInLawKey, 'Chasan R’', number === 1 ? 'e.g. Rabbi Chaim Weiss' : 'e.g. Rabbi Moshe Green'),
    ],
  };
};

/** Venue name + address + date + time (Chasunah / Sheva Brachos / Tenoyim) */
export const venueDateSection = (options?: {
  venueLabel?: string;
  venuePlaceholder?: string;
}): FormSection => ({
  title: 'Venue',
  fields: [
    text('venueName', options?.venueLabel ?? 'Hall Name', options?.venuePlaceholder ?? 'e.g. The Grand Ballroom', true),
    { key: 'venueAddress', label: 'Address', type: 'location', placeholder: 'Full address', required: true },
    { key: 'date', label: 'Date', type: 'date', required: true },
    { key: 'time', label: 'Time', type: 'time' },
  ],
});

/** Father block: fathersName / son / sonInLaw */
export const fatherSection: FormSection = {
  title: 'Father',
  fields: [
    text('fathersName', 'Name', 'e.g. Rabbi Menachem Goldstein', true),
    text('son', 'Ben R’', 'e.g. Rabbi Yisroel Goldstein'),
    text('sonInLaw', 'Chasan R’', 'e.g. Rabbi Chaim Weiss'),
  ],
};

/** Address + whoseHouse + date + one time field (Bris, Zocher, Kiddush, Pidyon Haben, Voch Nocht ...) */
export const locationDetailsSection = (options?: {
  title?: string;
  timeKey?: string;
  timeLabel?: string;
  includeTime?: boolean;
  includeDate?: boolean;
  whoseHousePlaceholder?: string;
}): FormSection => ({
  title: options?.title ?? 'Venue',
  fields: [
    { key: 'address', label: 'Address', type: 'location', placeholder: 'Full address', required: true },
    text('whoseHouse', 'Location Description', options?.whoseHousePlaceholder ?? 'e.g. Father-in-law’s house'),
    ...(options?.includeDate === false
      ? []
      : [{ key: 'date', label: 'Date', type: 'date' as const, required: true }]),
    ...(options?.includeTime === false
      ? []
      : [{ key: options?.timeKey ?? 'time', label: options?.timeLabel ?? 'Time', type: 'time' as const }]),
  ],
});

export { text as textField };
