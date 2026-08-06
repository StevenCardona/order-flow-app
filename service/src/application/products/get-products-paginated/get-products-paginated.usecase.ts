import { INormalizedPagination, normalizePagination } from '@/infrastructure/types/paginate-request';
import { buildPaginatedResult, IPaginatedResult } from '@/infrastructure/types/paginate-response';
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

  async execute(request: GetProductsPaginatedRequest): Promise<IPaginatedResult<ProductResponseDTO>> {
    const pagination = normalizePagination(request, {
      allowedOrderBy: PRODUCTS_ALLOWED_ORDER_BY,
      defaultOrderBy: 'name',
    });
    const where = this.buildWhere(request);
    const orderBy = this.buildOrderBy(pagination);

    const { data, total } = await this.repository.getPaginated({
      skip: pagination.skip,
      take: pagination.take,
      orderBy,
      where,
    });

    return buildPaginatedResult(
      data.map(toProductResponse),
      total,
      pagination.page,
      pagination.pageSize,
    );
  }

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

  private buildOrderBy(
    pagination: INormalizedPagination,
  ): Prisma.ProductOrderByWithRelationInput {
    if (pagination.orderBy === 'category') {
      return { category: { name: pagination.order } };
    }

    return { [pagination.orderBy]: pagination.order } as Prisma.ProductOrderByWithRelationInput;
  }
}
