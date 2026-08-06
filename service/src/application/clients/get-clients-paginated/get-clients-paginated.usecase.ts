import {
  normalizePagination,
  toPaginationRepoParams,
} from '@/infrastructure/types/pagination';
import { buildPaginatedResult, PaginatedResult } from '@/infrastructure/types/pagination-result';
import type { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { toClientResponse } from '../shared/client.mapper';
import { ClientResponseDTO } from '../shared/client.response';
import {
  CLIENTS_ALLOWED_ORDER_BY,
  GetClientsPaginatedRequest,
} from './get-clients-paginated.model';

export class GetClientsPaginatedUseCase {
  constructor(private readonly repository: IClientRepository) {}

  /**
   * Returns a paginated, filtered, and sorted list of clients.
   * @param request - Pagination, sort, search, and filter options from the API.
   * @returns Paginated client response DTOs for the controller.
   */
  async execute(request: GetClientsPaginatedRequest): Promise<PaginatedResult<ClientResponseDTO>> {
    // Normalize page, pageSize, and orderBy against the allowed whitelist.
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

    // Build the Prisma where clause from filters and searchTerm.
    const where = this.buildWhere(request);

    // Persist layer: fetch the page and total count.
    const { data, total } = await this.repository.getPaginated(
      toPaginationRepoParams<Prisma.ClientWhereInput, Prisma.ClientOrderByWithRelationInput>(
        pagination,
        where,
      ),
    );

    // Map entities and wrap them in the paginated result envelope.
    return buildPaginatedResult(
      data.map(toClientResponse),
      total,
      pagination.page,
      pagination.pageSize,
    );
  }

  /**
   * Builds an optional Prisma where clause from list filters and free-text search.
   * @param request - Incoming paginated clients request.
   * @returns Where input when any filter/search applies; otherwise undefined.
   */
  private buildWhere(request: GetClientsPaginatedRequest): Prisma.ClientWhereInput | undefined {
    const filters = request.filters;
    const where: Prisma.ClientWhereInput = {};

    if (filters?.isActive !== undefined) {
      where.isActive = filters.isActive;
    }
    if (filters?.canRemarketing !== undefined) {
      where.canRemarketing = filters.canRemarketing;
    }
    if (filters?.gender !== undefined) {
      where.gender = filters.gender;
    }
    if (filters?.city !== undefined) {
      where.city = { equals: filters.city, mode: 'insensitive' };
    }

    const searchTerm = request.searchTerm?.trim();
    if (searchTerm) {
      where.OR = [
        { fullName: { contains: searchTerm, mode: 'insensitive' } },
        { document: { contains: searchTerm, mode: 'insensitive' } },
        { email: { contains: searchTerm, mode: 'insensitive' } },
      ];
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }
}
