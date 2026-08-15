import { Prisma } from '@/persistence/prisma/generated/prisma/client';

const auditUserSelect = {
  select: { username: true },
} as const;

/** Product fields returned with each order line on detail views. */
export const orderItemProductSelect = {
  select: {
    id: true,
    name: true,
    sku: true,
    imageUrl: true,
    price: true,
  },
} as const;

export const orderWithItemsInclude = {
  createdByUser: auditUserSelect,
  updatedByUser: auditUserSelect,
  client: {
    select: { id: true, fullName: true, email: true, cellphone: true, document: true, city: true, gender: true },
  },
  shippingMethod: {
    select: { id: true, name: true, price: true },
  },
  items: {
    orderBy: { createdAt: 'asc' as const },
    include: {
      createdByUser: auditUserSelect,
      updatedByUser: auditUserSelect,
      product: orderItemProductSelect,
    },
  },
} satisfies Prisma.OrderInclude;

export type OrderWithItemsInclude = Prisma.OrderGetPayload<{
  include: typeof orderWithItemsInclude;
}>;

export type OrderItemWithAudit = OrderWithItemsInclude['items'][number];

/** Lightweight include for list / paginated responses (no line items). */
export const orderListInclude = {
  createdByUser: auditUserSelect,
  updatedByUser: auditUserSelect,
  client: {
    select: { id: true, fullName: true },
  },
  shippingMethod: {
    select: { id: true, name: true, price: true },
  },
  _count: {
    select: { items: true },
  },
} satisfies Prisma.OrderInclude;

export type OrderListInclude = Prisma.OrderGetPayload<{
  include: typeof orderListInclude;
}>;

export const sortOrder = {
  createdAt: 'desc',
} satisfies Prisma.OrderOrderByWithRelationInput;
