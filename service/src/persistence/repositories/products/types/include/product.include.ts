import { Prisma } from '@/persistence/prisma/generated/prisma/client';

export const sortProduct = {
  name: 'asc',
} satisfies Prisma.ProductOrderByWithRelationInput;

export const productInclude = {
  category: {
    select: { id: true, name: true },
  },
  createdByUser: {
    select: { username: true },
  },
  updatedByUser: {
    select: { username: true },
  },
} satisfies Prisma.ProductInclude;

export type ProductWithInclude = Prisma.ProductGetPayload<{
  include: typeof productInclude;
}>;
