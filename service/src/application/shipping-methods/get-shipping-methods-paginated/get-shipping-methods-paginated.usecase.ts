import {
  buildPaginatedResult,
  normalizePagination,
  toPaginationQuery,
  type PaginatedResult,
} from '@/infrastructure/pagination';
import type { ShippingMethod } from '@/domain/shipping-methods/shipping-method.entity';
import { IShippingMethodRepository } from '@/infrastructure/ports';
import {
  GetShippingMethodsPaginatedRequest,
  SHIPPING_METHODS_ALLOWED_ORDER_BY,
} from './get-shipping-methods-paginated.model';

export class GetShippingMethodsPaginatedUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  /**
   * Returns a paginated, filterable list of shipping methods.
   * @param request - Pagination, search, and filter options
   * @returns PaginatedResult of shipping methods
   */
  async execute(request: GetShippingMethodsPaginatedRequest): Promise<PaginatedResult<ShippingMethod>> {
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

    const { data, total } = await this.repository.getPaginated(
      toPaginationQuery(pagination, {
        ...(request.filters ?? {}),
        ...(request.searchTerm !== undefined ? { searchTerm: request.searchTerm } : {}),
      }),
    );

    return buildPaginatedResult(data, total, pagination.page, pagination.pageSize);
  }
}
