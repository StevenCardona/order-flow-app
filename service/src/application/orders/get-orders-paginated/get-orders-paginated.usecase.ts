import { NormalizedPagination, normalizePagination } from '@/infrastructure/types/pagination';
import { buildPaginatedResult, PaginatedResult } from '@/infrastructure/types/pagination-result';
import type { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { OrderStatus } from '@/persistence/types/constants/order-status';
import { PaymentMethod } from '@/persistence/types/constants/payment-method';
import { IOrderRepository } from '@/persistence/types/interfaces/orders/iorder.repository';
import { toOrderListResponse } from '../shared/order/order.mapper';
import { OrderListResponseDTO } from '../shared/order/order.response';
import { GetOrdersPaginatedRequest, ORDERS_ALLOWED_ORDER_BY } from './get-orders-paginated.model';

const ORDER_STATUS_VALUES = Object.values(OrderStatus) as string[];
const PAYMENT_METHOD_VALUES = Object.values(PaymentMethod) as string[];

export class GetOrdersPaginatedUseCase {
  constructor(private readonly repository: IOrderRepository) {}

  /**
   * Returns a paginated, filterable, searchable list of orders (summary DTO).
   */
  async execute(request: GetOrdersPaginatedRequest): Promise<PaginatedResult<OrderListResponseDTO>> {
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

    const where = this.buildWhere(request);
    const orderBy = this.buildOrderBy(pagination);

    const { data, total } = await this.repository.getPaginated({
      skip: pagination.skip,
      take: pagination.take,
      orderBy,
      where,
    });

    return buildPaginatedResult(data.map(toOrderListResponse), total, pagination.page, pagination.pageSize);
  }

  private buildWhere(request: GetOrdersPaginatedRequest): Prisma.OrderWhereInput | undefined {
    const filters = request.filters;
    const where: Prisma.OrderWhereInput = {};

    if (filters?.status !== undefined) {
      where.status = filters.status;
    }
    if (filters?.paymentMethod !== undefined) {
      where.paymentMethod = filters.paymentMethod;
    }
    if (filters?.shippingMethodId !== undefined) {
      where.shippingMethodId = filters.shippingMethodId;
    }

    const searchTerm = request.searchTerm?.trim();
    if (searchTerm) {
      const lowered = searchTerm.toLowerCase();
      const or: Prisma.OrderWhereInput[] = [
        { orderNumber: { contains: searchTerm, mode: 'insensitive' } },
        { client: { fullName: { contains: searchTerm, mode: 'insensitive' } } },
      ];

      const matchingStatuses = ORDER_STATUS_VALUES.filter((value) => value.toLowerCase().includes(lowered));
      if (matchingStatuses.length > 0) {
        or.push({ status: { in: matchingStatuses as OrderStatus[] } });
      }

      const matchingPayments = PAYMENT_METHOD_VALUES.filter((value) => value.toLowerCase().includes(lowered));
      if (matchingPayments.length > 0) {
        or.push({ paymentMethod: { in: matchingPayments as PaymentMethod[] } });
      }

      where.OR = or;
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }

  private buildOrderBy(pagination: NormalizedPagination): Prisma.OrderOrderByWithRelationInput {
    if (pagination.orderBy === 'price' || pagination.orderBy === 'totalPrice') {
      return { totalPrice: pagination.order };
    }
    if (pagination.orderBy === 'shippingMethod') {
      return { shippingMethod: { name: pagination.order } };
    }
    return {
      [pagination.orderBy]: pagination.order,
    } as Prisma.OrderOrderByWithRelationInput;
  }
}
