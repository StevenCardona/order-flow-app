import { NormalizedPagination, normalizePagination } from '@/infrastructure/types/pagination';
import { buildPaginatedResult, PaginatedResult } from '@/infrastructure/types/pagination-result';
import type { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';
import { toShippingMethodResponse } from '../shared/shipping-method.mapper';
import { ShippingMethodResponseDTO } from '../shared/shipping-method.response';
import {
  GetShippingMethodsPaginatedRequest,
  SHIPPING_METHODS_ALLOWED_ORDER_BY,
} from './get-shipping-methods-paginated.model';

export class GetShippingMethodsPaginatedUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  /**
   * Returns a paginated, filterable list of shipping methods.
   * @param request - Pagination, search, and filter options
   * @returns PaginatedResult of shipping method response DTOs
   */
  async execute(
    request: GetShippingMethodsPaginatedRequest,
  ): Promise<PaginatedResult<ShippingMethodResponseDTO>> {
    // Normalize pagination params
    const pagination = normalizePagination(
      {
        ...request,
        order: request.order ?? 'asc',
      },
      {
        allowedOrderBy: SHIPPING_METHODS_ALLOWED_ORDER_BY,
        defaultOrderBy: 'shippingCompany',
      },
    );
    // Build where / orderBy
    const where = this.buildWhere(request);
    const orderBy = this.buildOrderBy(pagination);

    // Persist query (paginated fetch)
    const { data, total } = await this.repository.getPaginated({
      skip: pagination.skip,
      take: pagination.take,
      orderBy,
      where,
    });

    // Map to PaginatedResult
    return buildPaginatedResult(
      data.map(toShippingMethodResponse),
      total,
      pagination.page,
      pagination.pageSize,
    );
  }

  /**
   * Builds Prisma where from active/company filters and searchTerm.
   * @param request - Paginated list request from the API.
   * @returns Where clause, or undefined when no filters apply.
   */
  private buildWhere(
    request: GetShippingMethodsPaginatedRequest,
  ): Prisma.ShippingMethodWhereInput | undefined {
    const filters = request.filters;
    const where: Prisma.ShippingMethodWhereInput = {};

    if (filters?.isActive !== undefined) {
      where.isActive = filters.isActive;
    }
    if (filters?.shippingCompany !== undefined) {
      where.shippingCompany = {
        contains: filters.shippingCompany,
        mode: 'insensitive',
      };
    }

    const searchTerm = request.searchTerm?.trim();
    if (searchTerm) {
      where.OR = [
        { name: { contains: searchTerm, mode: 'insensitive' } },
        { description: { contains: searchTerm, mode: 'insensitive' } },
      ];
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }

  /**
   * Maps normalized orderBy to a Prisma orderBy object.
   * @param pagination - Normalized pagination values.
   * @returns Prisma orderBy for the shipping-method query.
   */
  private buildOrderBy(
    pagination: NormalizedPagination,
  ): Prisma.ShippingMethodOrderByWithRelationInput {
    return {
      [pagination.orderBy]: pagination.order,
    } as Prisma.ShippingMethodOrderByWithRelationInput;
  }
}
