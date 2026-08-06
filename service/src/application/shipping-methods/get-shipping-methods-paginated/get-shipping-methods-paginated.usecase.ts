import { INormalizedPagination, normalizePagination } from '@/infrastructure/types/paginate-request';
import { buildPaginatedResult, IPaginatedResult } from '@/infrastructure/types/paginate-response';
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

  async execute(
    request: GetShippingMethodsPaginatedRequest,
  ): Promise<IPaginatedResult<ShippingMethodResponseDTO>> {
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
    const where = this.buildWhere(request);
    const orderBy = this.buildOrderBy(pagination);

    const { data, total } = await this.repository.getPaginated({
      skip: pagination.skip,
      take: pagination.take,
      orderBy,
      where,
    });

    return buildPaginatedResult(
      data.map(toShippingMethodResponse),
      total,
      pagination.page,
      pagination.pageSize,
    );
  }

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

  private buildOrderBy(
    pagination: INormalizedPagination,
  ): Prisma.ShippingMethodOrderByWithRelationInput {
    return {
      [pagination.orderBy]: pagination.order,
    } as Prisma.ShippingMethodOrderByWithRelationInput;
  }
}
