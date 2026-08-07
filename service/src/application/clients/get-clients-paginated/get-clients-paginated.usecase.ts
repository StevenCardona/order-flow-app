import {
  buildPaginatedResult,
  normalizePagination,
  toPaginationQuery,
  type PaginatedResult,
} from '@/infrastructure/pagination';
import type { Client } from '@/domain/clients/client.entity';
import { IClientRepository } from '@/infrastructure/ports';
import { CLIENTS_ALLOWED_ORDER_BY, GetClientsPaginatedRequest } from './get-clients-paginated.model';

export class GetClientsPaginatedUseCase {
  constructor(private readonly repository: IClientRepository) {}

  /**
   * Returns a paginated, filtered, and sorted list of clients.
   * @param request - Pagination, sort, search, and filter options from the API.
   * @returns Paginated clients.
   */
  async execute(request: GetClientsPaginatedRequest): Promise<PaginatedResult<Client>> {
    const pagination = normalizePagination(
      {
        ...request,
        order: request.order ?? 'asc',
      },
      {
        allowedOrderBy: CLIENTS_ALLOWED_ORDER_BY,
        defaultOrderBy: 'fullName',
      },
    );

    const { data, total } = await this.repository.getPaginated(
      toPaginationQuery(pagination, {
        ...(request.filters ?? {}),
        ...(request.searchTerm !== undefined ? { searchTerm: request.searchTerm } : {}),
      }),
    );

    return buildPaginatedResult(data, total, pagination.page, pagination.pageSize);
  }
}
