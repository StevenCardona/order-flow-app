import { Prisma } from '@/persistence/prisma/generated/prisma/client';

export const sortCategory = {
  name: 'asc',
} satisfies Prisma.CategoryOrderByWithRelationInput;

export const categoryInclude = {
  createdByUser: {
    select: { username: true },
  },
  updatedByUser: {
    select: { username: true },
  },
} satisfies Prisma.CategoryInclude;

export type CategoryWithAudit = Prisma.CategoryGetPayload<{
  include: typeof categoryInclude;
}>;
