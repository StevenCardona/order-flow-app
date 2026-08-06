import { Prisma } from '@/persistence/prisma/generated/prisma/client';

const auditUserSelect = {
  select: { username: true },
} as const;

export const orderWithItemsInclude = {
  createdByUser: auditUserSelect,
  updatedByUser: auditUserSelect,
  items: {
    orderBy: { createdAt: 'asc' as const },
    include: {
      createdByUser: auditUserSelect,
      updatedByUser: auditUserSelect,
    },
  },
} satisfies Prisma.OrderInclude;

export type OrderWithItemsInclude = Prisma.OrderGetPayload<{
  include: typeof orderWithItemsInclude;
}>;

export type OrderItemWithAudit = OrderWithItemsInclude['items'][number];
