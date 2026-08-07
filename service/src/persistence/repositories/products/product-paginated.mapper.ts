import type { ProductsPaginatedCriteria } from '@/application/products/get-products-paginated/get-products-paginated.model';
import type { SortSpec } from '@/infrastructure/pagination';
import type { Prisma } from '@/persistence/prisma/generated/prisma/client';

/** Maps abstract list criteria to a Prisma Product where clause. */
export function toProductWhere(criteria?: ProductsPaginatedCriteria): Prisma.ProductWhereInput | undefined {
  if (!criteria) {
    return undefined;
  }

  const where: Prisma.ProductWhereInput = {};

  if (criteria.categoryId !== undefined) {
    where.categoryId = criteria.categoryId;
  }
  if (criteria.isActive !== undefined) {
    where.isActive = criteria.isActive;
  }

  const searchTerm = criteria.searchTerm?.trim();
  if (searchTerm) {
    where.OR = [
      { name: { contains: searchTerm, mode: 'insensitive' } },
      { sku: { contains: searchTerm, mode: 'insensitive' } },
      { description: { contains: searchTerm, mode: 'insensitive' } },
    ];
  }

  return Object.keys(where).length > 0 ? where : undefined;
}

/** Maps abstract sort to a Prisma Product orderBy (nested category name when sorting by category). */
export function toProductOrderBy(sort: SortSpec): Prisma.ProductOrderByWithRelationInput {
  if (sort.field === 'category') {
    return { category: { name: sort.direction } };
  }

  return { [sort.field]: sort.direction } as Prisma.ProductOrderByWithRelationInput;
}
