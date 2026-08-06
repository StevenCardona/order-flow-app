export const UserRoleName = {
  ADMIN: 'admin',
  SELLER: 'seller',
} as const;

export type UserRoleName = (typeof UserRoleName)[keyof typeof UserRoleName];
