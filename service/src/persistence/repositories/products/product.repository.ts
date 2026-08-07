import type { ProductsPaginatedCriteria } from '@/application/products/get-products-paginated/get-products-paginated.model';
import { CreateProductDTO } from '@/application/products/create-product/create-product.model';
import { UpdateProductDTO } from '@/application/products/update-product/update-product.model';
import {
  Product,
  ProductMostOrdered,
  ProductMostOrderedToDomain,
  ProductToDomain,
} from '@/domain/products/product.entity';
import type { PaginationQuery } from '@/infrastructure/pagination';
import { prisma } from '@/persistence/prisma/config/prisma';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { IProductRepository } from '@/infrastructure/ports';
import { toProductOrderBy, toProductWhere } from './product-paginated.mapper';
import { productInclude, sortProduct } from './types/include/product.include';

type MostOrderedSqlRow = {
  product_id: string;
  order_count: number;
  units_sold: number;
};

export class ProductRepository implements IProductRepository {
  async create(data: CreateProductDTO): Promise<Product> {
    const product = await prisma.product.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
      include: productInclude,
    });

    return ProductToDomain(product);
  }

  async update(id: string, data: UpdateProductDTO): Promise<Product> {
    const product = await prisma.product.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: productInclude,
    });

    return ProductToDomain(product);
  }

  async getAll(activeOnly = false): Promise<Product[]> {
    const products = await prisma.product.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: productInclude,
      orderBy: sortProduct,
    });

    return products.map(ProductToDomain);
  }

  async getPaginated(
    query: PaginationQuery<ProductsPaginatedCriteria>,
  ): Promise<{ data: Product[]; total: number }> {
    const where = toProductWhere(query.criteria);
    const orderBy = toProductOrderBy(query.sort);

    const [rows, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: productInclude,
        orderBy,
        skip: query.offset,
        take: query.limit,
      }),
      prisma.product.count({ where }),
    ]);

    return { data: rows.map(ProductToDomain), total };
  }

  async getById(id: string): Promise<Product | null> {
    const product = await prisma.product.findUnique({
      where: { id },
      include: productInclude,
    });

    return product ? ProductToDomain(product) : null;
  }

  async getBySku(sku: string): Promise<Product | null> {
    const product = await prisma.product.findUnique({
      where: { sku },
      include: productInclude,
    });

    return product ? ProductToDomain(product) : null;
  }

  async getMostOrdered(limit: number): Promise<ProductMostOrdered[]> {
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
        ProductMostOrderedToDomain({
          product,
          orderCount: row.order_count,
          unitsSold: row.units_sold,
        }),
      ];
    });
  }
}
