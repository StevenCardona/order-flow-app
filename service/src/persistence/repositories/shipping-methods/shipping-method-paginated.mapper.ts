import type { ShippingMethodsPaginatedCriteria } from '@/application/shipping-methods/get-shipping-methods-paginated/get-shipping-methods-paginated.model';
import type { SortSpec } from '@/infrastructure/pagination';
import type { Prisma } from '@/persistence/prisma/generated/prisma/client';

/** Maps abstract list criteria to a Prisma ShippingMethod where clause. */
export function toShippingMethodWhere(
  criteria?: ShippingMethodsPaginatedCriteria,
): Prisma.ShippingMethodWhereInput | undefined {
  if (!criteria) {
    return undefined;
  }

  const where: Prisma.ShippingMethodWhereInput = {};

  if (criteria.isActive !== undefined) {
    where.isActive = criteria.isActive;
  }
  if (criteria.shippingCompany !== undefined) {
    where.shippingCompany = {
      contains: criteria.shippingCompany,
      mode: 'insensitive',
    };
  }

  const searchTerm = criteria.searchTerm?.trim();
  if (searchTerm) {
    where.OR = [
      { name: { contains: searchTerm, mode: 'insensitive' } },
      { description: { contains: searchTerm, mode: 'insensitive' } },
    ];
  }

  return Object.keys(where).length > 0 ? where : undefined;
}

/** Maps abstract sort to a Prisma ShippingMethod orderBy. */
export function toShippingMethodOrderBy(sort: SortSpec): Prisma.ShippingMethodOrderByWithRelationInput {
  return {
    [sort.field]: sort.direction,
  } as Prisma.ShippingMethodOrderByWithRelationInput;
}
