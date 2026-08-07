import {
  buildPaginatedResult,
  normalizePagination,
  toPaginationQuery,
  type PaginatedResult,
} from '@/infrastructure/pagination';
import type { User } from '@/domain/auth/users/user.entity';
import { IUserRepository } from '@/infrastructure/ports';
import { GetUsersPaginatedRequest, USERS_ALLOWED_ORDER_BY } from './get-users-paginated.model';

export class GetUsersPaginatedUseCase {
  constructor(private readonly repository: IUserRepository) {}

  /**
   * Returns a paginated list of users with optional filters and search.
   * @param request - Pagination, sort, filters, and search term from the API.
   * @returns Paginated users.
   */
  async execute(request: GetUsersPaginatedRequest): Promise<PaginatedResult<User>> {
    const pagination = normalizePagination(request, {
      allowedOrderBy: USERS_ALLOWED_ORDER_BY,
    });

    const { data, total } = await this.repository.getPaginated(
      toPaginationQuery(pagination, {
        ...(request.filters ?? {}),
        ...(request.searchTerm !== undefined ? { searchTerm: request.searchTerm } : {}),
      }),
    );

    return buildPaginatedResult(data, total, pagination.page, pagination.pageSize);
  }
}
