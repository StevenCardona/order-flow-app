import { Prisma } from '@/persistence/prisma/generated/prisma/client';

export const sortUser = {
  createdAt: 'desc',
} satisfies Prisma.UserOrderByWithRelationInput;

export const userInclude = {
  role: {
    select: { name: true },
  },
  createdByUser: {
    select: { username: true },
  },
  updatedByUser: {
    select: { username: true },
  },
} satisfies Prisma.UserInclude;

export type UserWithInclude = Prisma.UserGetPayload<{
  include: typeof userInclude;
}>;
