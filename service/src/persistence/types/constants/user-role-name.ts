export const UserRoleName = {
  ADMIN: 'admin',
  VENDEDOR: 'vendedor',
} as const;

export type UserRoleName = (typeof UserRoleName)[keyof typeof UserRoleName];
