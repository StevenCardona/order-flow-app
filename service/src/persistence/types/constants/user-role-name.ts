export const UserRoleName = {
  ADMIN: 'administrador',
  SELLER: 'vendedor',
} as const;

export type UserRoleName = (typeof UserRoleName)[keyof typeof UserRoleName];
