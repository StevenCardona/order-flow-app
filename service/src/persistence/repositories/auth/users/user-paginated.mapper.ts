import type { UsersPaginatedCriteria } from '@/application/auth/users/get-users-paginated/get-users-paginated.model';
import type { SortSpec } from '@/infrastructure/pagination';
import type { Prisma } from '@/persistence/prisma/generated/prisma/client';

/** Maps abstract list criteria to a Prisma User where clause. */
export function toUserWhere(criteria?: UsersPaginatedCriteria): Prisma.UserWhereInput | undefined {
  if (!criteria) {
    return undefined;
  }

  const where: Prisma.UserWhereInput = {};

  if (criteria.isActive !== undefined) {
    where.isActive = criteria.isActive;
  }
  if (criteria.mustChangePassword !== undefined) {
    where.mustChangePassword = criteria.mustChangePassword;
  }

  const searchTerm = criteria.searchTerm?.trim();
  if (searchTerm) {
    where.OR = [
      { username: { contains: searchTerm, mode: 'insensitive' } },
      { email: { contains: searchTerm, mode: 'insensitive' } },
      { fullName: { contains: searchTerm, mode: 'insensitive' } },
      { document: { contains: searchTerm, mode: 'insensitive' } },
    ];
  }

  return Object.keys(where).length > 0 ? where : undefined;
}

/** Maps abstract sort to a Prisma User orderBy. */
export function toUserOrderBy(sort: SortSpec): Prisma.UserOrderByWithRelationInput {
  return { [sort.field]: sort.direction } as Prisma.UserOrderByWithRelationInput;
}
