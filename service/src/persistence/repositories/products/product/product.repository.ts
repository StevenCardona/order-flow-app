import { CreateProductDTO } from '@/application/products/create-product/create-product.model';
import { UpdateProductDTO } from '@/application/products/update-product/update-product.model';
import { IPaginateRepoParams } from '@/infrastructure/types/paginate-request';
import { prisma } from '@/persistence/prisma/config/prisma';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { IProductRepository } from '@/persistence/types/interfaces/products/iproduct.repository';
import { productInclude, ProductWithInclude, sortProduct } from './product.include';

export class ProductRepository implements IProductRepository {
  async create(data: CreateProductDTO): Promise<ProductWithInclude> {
    return prisma.product.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
      include: productInclude,
    });
  }

  async update(id: string, data: UpdateProductDTO): Promise<ProductWithInclude> {
    return prisma.product.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: productInclude,
    });
  }

  async getAll(activeOnly = false): Promise<ProductWithInclude[]> {
    return prisma.product.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: productInclude,
      orderBy: sortProduct,
    });
  }

  async getPaginated(
    params: IPaginateRepoParams<Prisma.ProductWhereInput, Prisma.ProductOrderByWithRelationInput>,
  ): Promise<{ data: ProductWithInclude[]; total: number }> {
    const { skip, take, orderBy, where } = params;

    const [data, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: productInclude,
        orderBy,
        skip,
        take,
      }),
      prisma.product.count({ where }),
    ]);

    return { data, total };
  }

  async getById(id: string): Promise<ProductWithInclude | null> {
    return prisma.product.findUnique({
      where: { id },
      include: productInclude,
    });
  }

  async getBySku(sku: string): Promise<ProductWithInclude | null> {
    return prisma.product.findUnique({
      where: { sku },
      include: productInclude,
    });
  }
}
