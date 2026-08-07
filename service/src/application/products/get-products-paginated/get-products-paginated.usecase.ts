import {
  buildPaginatedResult,
  normalizePagination,
  toPaginationQuery,
  type PaginatedResult,
} from '@/infrastructure/pagination';
import type { Product } from '@/domain/products/product.entity';
import { IProductRepository } from '@/infrastructure/ports';
import { GetProductsPaginatedRequest, PRODUCTS_ALLOWED_ORDER_BY } from './get-products-paginated.model';

export class GetProductsPaginatedUseCase {
  constructor(private readonly repository: IProductRepository) {}

  /**
   * Returns a paginated, filterable list of products.
   * @param request - Pagination, search, and filter options
   * @returns PaginatedResult of products
   */
  async execute(request: GetProductsPaginatedRequest): Promise<PaginatedResult<Product>> {
    const pagination = normalizePagination(request, {
      allowedOrderBy: PRODUCTS_ALLOWED_ORDER_BY,
      defaultOrderBy: 'name',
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
