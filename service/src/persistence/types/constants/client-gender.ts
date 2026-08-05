export const ClientGender = {
  MALE: 'male',
  FEMALE: 'female',
  OTHER: 'other',
  PREFER_NOT_TO_SAY: 'prefer_not_to_say',
} as const;

export type ClientGender = (typeof ClientGender)[keyof typeof ClientGender];
