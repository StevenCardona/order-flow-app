import { Prisma } from '@/persistence/prisma/generated/prisma/client';

export const sortShippingMethod = {
  shippingCompany: 'asc',
} satisfies Prisma.ShippingMethodOrderByWithRelationInput;

export const shippingMethodInclude = {
  createdByUser: {
    select: { username: true },
  },
  updatedByUser: {
    select: { username: true },
  },
} satisfies Prisma.ShippingMethodInclude;

export type ShippingMethodWithInclude = Prisma.ShippingMethodGetPayload<{
  include: typeof shippingMethodInclude;
}>;
