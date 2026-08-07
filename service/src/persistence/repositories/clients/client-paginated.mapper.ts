import type { ClientsPaginatedCriteria } from '@/application/clients/get-clients-paginated/get-clients-paginated.model';
import type { SortSpec } from '@/infrastructure/pagination';
import type { Prisma } from '@/persistence/prisma/generated/prisma/client';

/** Maps abstract list criteria to a Prisma Client where clause. */
export function toClientWhere(criteria?: ClientsPaginatedCriteria): Prisma.ClientWhereInput | undefined {
  if (!criteria) {
    return undefined;
  }

  const where: Prisma.ClientWhereInput = {};

  if (criteria.isActive !== undefined) {
    where.isActive = criteria.isActive;
  }
  if (criteria.canRemarketing !== undefined) {
    where.canRemarketing = criteria.canRemarketing;
  }
  if (criteria.gender !== undefined) {
    where.gender = criteria.gender;
  }
  if (criteria.city !== undefined) {
    where.city = { equals: criteria.city, mode: 'insensitive' };
  }

  const searchTerm = criteria.searchTerm?.trim();
  if (searchTerm) {
    where.OR = [
      { fullName: { contains: searchTerm, mode: 'insensitive' } },
      { document: { contains: searchTerm, mode: 'insensitive' } },
      { email: { contains: searchTerm, mode: 'insensitive' } },
    ];
  }

  return Object.keys(where).length > 0 ? where : undefined;
}

/** Maps abstract sort to a Prisma Client orderBy. */
export function toClientOrderBy(sort: SortSpec): Prisma.ClientOrderByWithRelationInput {
  return { [sort.field]: sort.direction } as Prisma.ClientOrderByWithRelationInput;
}
