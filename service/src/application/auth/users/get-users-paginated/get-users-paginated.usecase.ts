import {
  normalizePagination,
  toPaginationRepoParams,
} from '@/infrastructure/types/pagination';
import { buildPaginatedResult, PaginatedResult } from '@/infrastructure/types/pagination-result';
import type { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';
import { toUserResponse } from '../shared/user.mapper';
import { UserResponseDTO } from '../shared/user.response';
import {
  GetUsersPaginatedRequest,
  USERS_ALLOWED_ORDER_BY,
} from './get-users-paginated.model';

export class GetUsersPaginatedUseCase {
  constructor(private readonly repository: IUserRepository) {}

  /**
   * Returns a paginated list of users with optional filters and search.
   * @param request - Pagination, sort, filters, and search term from the API.
   * @returns Paginated mapped user response DTOs for the controller.
   */
  async execute(request: GetUsersPaginatedRequest): Promise<PaginatedResult<UserResponseDTO>> {
    // Normalize pagination and validate allowed order-by fields.
    const pagination = normalizePagination(request, {
      allowedOrderBy: USERS_ALLOWED_ORDER_BY,
    });
    // Build Prisma where clauses from filters and search term.
    const where = this.buildWhere(request);

    // Persist query: load the paginated page and total count.
    const { data, total } = await this.repository.getPaginated(
      toPaginationRepoParams<Prisma.UserWhereInput, Prisma.UserOrderByWithRelationInput>(
        pagination,
        where,
      ),
    );

    // Map entities and wrap them in a paginated result.
    return buildPaginatedResult(data.map(toUserResponse), total, pagination.page, pagination.pageSize);
  }

  /**
   * Builds Prisma where from request filters and searchTerm.
   * @param request - Paginated list request from the API.
   * @returns Where clause, or undefined when no filters apply.
   */
  private buildWhere(request: GetUsersPaginatedRequest): Prisma.UserWhereInput | undefined {
    const filters = request.filters;
    const where: Prisma.UserWhereInput = {};

    if (filters?.isActive !== undefined) {
      where.isActive = filters.isActive;
    }
    if (filters?.mustChangePassword !== undefined) {
      where.mustChangePassword = filters.mustChangePassword;
    }

    const searchTerm = request.searchTerm?.trim();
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
}
