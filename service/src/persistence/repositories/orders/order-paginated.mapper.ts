import type { OrdersPaginatedCriteria } from '@/application/orders/get-orders-paginated/get-orders-paginated.model';
import { OrderStatus, PaymentMethod } from '@/domain/orders/order.constants';
import type { SortSpec } from '@/infrastructure/pagination';
import type { Prisma } from '@/persistence/prisma/generated/prisma/client';

const ORDER_STATUS_VALUES = Object.values(OrderStatus) as string[];
const PAYMENT_METHOD_VALUES = Object.values(PaymentMethod) as string[];

/** Maps abstract list criteria to a Prisma Order where clause. */
export function toOrderWhere(criteria?: OrdersPaginatedCriteria): Prisma.OrderWhereInput | undefined {
  if (!criteria) {
    return undefined;
  }

  const where: Prisma.OrderWhereInput = {};

  if (criteria.status !== undefined) {
    where.status = criteria.status;
  }
  if (criteria.paymentMethod !== undefined) {
    where.paymentMethod = criteria.paymentMethod;
  }
  if (criteria.shippingMethodId !== undefined) {
    where.shippingMethodId = criteria.shippingMethodId;
  }

  const searchTerm = criteria.searchTerm?.trim();
  if (searchTerm) {
    const lowered = searchTerm.toLowerCase();
    const or: Prisma.OrderWhereInput[] = [
      { orderNumber: { contains: searchTerm, mode: 'insensitive' } },
      { client: { fullName: { contains: searchTerm, mode: 'insensitive' } } },
    ];

    const matchingStatuses = ORDER_STATUS_VALUES.filter((value) => value.toLowerCase().includes(lowered));
    if (matchingStatuses.length > 0) {
      or.push({ status: { in: matchingStatuses as OrderStatus[] } });
    }

    const matchingPayments = PAYMENT_METHOD_VALUES.filter((value) => value.toLowerCase().includes(lowered));
    if (matchingPayments.length > 0) {
      or.push({ paymentMethod: { in: matchingPayments as PaymentMethod[] } });
    }

    where.OR = or;
  }

  return Object.keys(where).length > 0 ? where : undefined;
}

/**
 * Maps abstract sort to a Prisma Order orderBy.
 * API alias `price` maps to `totalPrice`; `shippingMethod` sorts by related name.
 */
export function toOrderOrderBy(sort: SortSpec): Prisma.OrderOrderByWithRelationInput {
  if (sort.field === 'price' || sort.field === 'totalPrice') {
    return { totalPrice: sort.direction };
  }
  if (sort.field === 'shippingMethod') {
    return { shippingMethod: { name: sort.direction } };
  }
  return {
    [sort.field]: sort.direction,
  } as Prisma.OrderOrderByWithRelationInput;
}
