import { Prisma } from '@/persistence/prisma/generated/prisma/client';

export const sortRole = {
  createdAt: 'desc',
} satisfies Prisma.RoleOrderByWithRelationInput;

export const roleInclude = {
  createdByUser: {
    select: { username: true },
  },
  updatedByUser: {
    select: { username: true },
  },
} satisfies Prisma.RoleInclude;

export type RoleWithAudit = Prisma.RoleGetPayload<{
  include: typeof roleInclude;
}>;
