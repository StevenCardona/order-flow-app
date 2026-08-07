import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { orderWithItemsInclude } from '@/persistence/repositories/orders/types/include/order.include';

export const sortClient = {
  fullName: 'asc',
} satisfies Prisma.ClientOrderByWithRelationInput;

const auditUserSelect = {
  select: { username: true },
} as const;

export const clientInclude = {
  createdByUser: auditUserSelect,
  updatedByUser: auditUserSelect,
} satisfies Prisma.ClientInclude;

export type ClientWithInclude = Prisma.ClientGetPayload<{
  include: typeof clientInclude;
}>;

export const clientWithOrdersInclude = {
  ...clientInclude,
  orders: {
    orderBy: { createdAt: 'desc' as const },
    include: orderWithItemsInclude,
  },
} satisfies Prisma.ClientInclude;

export type ClientWithOrdersInclude = Prisma.ClientGetPayload<{
  include: typeof clientWithOrdersInclude;
}>;
