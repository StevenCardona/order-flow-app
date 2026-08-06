import { CreateProductDTO } from '@/application/products/create-product/create-product.model';
import { UpdateProductDTO } from '@/application/products/update-product/update-product.model';
import { PaginationRepoParams } from '@/infrastructure/types/pagination';
import { prisma } from '@/persistence/prisma/config/prisma';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import {
  IProductRepository,
  ProductMostOrderedRow,
} from '@/persistence/types/interfaces/products/iproduct.repository';
import { productInclude, ProductWithInclude, sortProduct } from './product.include';

type MostOrderedSqlRow = {
  product_id: string;
  order_count: number;
  units_sold: number;
};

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
    params: PaginationRepoParams<Prisma.ProductWhereInput, Prisma.ProductOrderByWithRelationInput>,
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

  async getMostOrdered(limit: number): Promise<ProductMostOrderedRow[]> {
    const rankings = await prisma.$queryRaw<MostOrderedSqlRow[]>(Prisma.sql`
      SELECT oi.product_id,
             COUNT(DISTINCT oi.order_id)::int AS order_count,
             COALESCE(SUM(oi.quantity), 0)::int AS units_sold
      FROM order_items oi
      INNER JOIN products p ON p.id = oi.product_id
      WHERE p.is_active = true
      GROUP BY oi.product_id
      ORDER BY order_count DESC, units_sold DESC
      LIMIT ${limit}
    `);

    if (rankings.length === 0) {
      return [];
    }

    const ids = rankings.map((row) => row.product_id);
    const products = await prisma.product.findMany({
      where: { id: { in: ids } },
      include: productInclude,
    });

    const byId = new Map(products.map((product) => [product.id, product]));

    return rankings.flatMap((row) => {
      const product = byId.get(row.product_id);
      if (!product) {
        return [];
      }
      return [
        {
          product,
          orderCount: row.order_count,
          unitsSold: row.units_sold,
        },
      ];
    });
  }
}
