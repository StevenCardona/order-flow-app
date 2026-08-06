import { NormalizedPagination, normalizePagination } from '@/infrastructure/types/pagination';
import { buildPaginatedResult, PaginatedResult } from '@/infrastructure/types/pagination-result';
import type { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { IProductRepository } from '@/persistence/types/interfaces/products/iproduct.repository';
import { toProductResponse } from '../shared/product.mapper';
import { ProductResponseDTO } from '../shared/product.response';
import {
  GetProductsPaginatedRequest,
  PRODUCTS_ALLOWED_ORDER_BY,
} from './get-products-paginated.model';

export class GetProductsPaginatedUseCase {
  constructor(private readonly repository: IProductRepository) {}

  /**
   * Returns a paginated, filterable list of products.
   * @param request - Pagination, search, and filter options
   * @returns PaginatedResult of product response DTOs
   */
  async execute(request: GetProductsPaginatedRequest): Promise<PaginatedResult<ProductResponseDTO>> {
    // Normalize pagination params
    const pagination = normalizePagination(request, {
      allowedOrderBy: PRODUCTS_ALLOWED_ORDER_BY,
      defaultOrderBy: 'name',
    });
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
      data.map(toProductResponse),
      total,
      pagination.page,
      pagination.pageSize,
    );
  }

  /**
   * Builds Prisma where from category/active filters and searchTerm.
   * @param request - Paginated list request from the API.
   * @returns Where clause, or undefined when no filters apply.
   */
  private buildWhere(request: GetProductsPaginatedRequest): Prisma.ProductWhereInput | undefined {
    const filters = request.filters;
    const where: Prisma.ProductWhereInput = {};

    if (filters?.categoryId !== undefined) {
      where.categoryId = filters.categoryId;
    }
    if (filters?.isActive !== undefined) {
      where.isActive = filters.isActive;
    }

    const searchTerm = request.searchTerm?.trim();
    if (searchTerm) {
      where.OR = [
        { name: { contains: searchTerm, mode: 'insensitive' } },
        { sku: { contains: searchTerm, mode: 'insensitive' } },
        { description: { contains: searchTerm, mode: 'insensitive' } },
      ];
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }

  /**
   * Maps normalized orderBy to a Prisma orderBy (nested category name when sorting by category).
   * @param pagination - Normalized pagination values.
   * @returns Prisma orderBy for the product query.
   */
  private buildOrderBy(
    pagination: NormalizedPagination,
  ): Prisma.ProductOrderByWithRelationInput {
    if (pagination.orderBy === 'category') {
      return { category: { name: pagination.order } };
    }

    return { [pagination.orderBy]: pagination.order } as Prisma.ProductOrderByWithRelationInput;
  }
}
