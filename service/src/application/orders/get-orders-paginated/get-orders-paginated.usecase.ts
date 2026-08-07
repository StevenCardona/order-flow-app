import {
  buildPaginatedResult,
  normalizePagination,
  toPaginationQuery,
  type PaginatedResult,
} from '@/infrastructure/pagination';
import type { Order } from '@/domain/orders/order.entity';
import { IOrderRepository } from '@/infrastructure/ports';
import { GetOrdersPaginatedRequest, ORDERS_ALLOWED_ORDER_BY } from './get-orders-paginated.model';

export class GetOrdersPaginatedUseCase {
  constructor(private readonly repository: IOrderRepository) {}

  /**
   * Returns a paginated, filterable, searchable list of orders.
   */
  async execute(request: GetOrdersPaginatedRequest): Promise<PaginatedResult<Order>> {
    const pagination = normalizePagination(
      {
        ...request,
        order: request.order ?? 'desc',
      },
      {
        allowedOrderBy: ORDERS_ALLOWED_ORDER_BY,
        defaultOrderBy: 'createdAt',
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
