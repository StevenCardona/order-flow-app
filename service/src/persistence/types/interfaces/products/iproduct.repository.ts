import { CreateProductDTO } from '@/application/products/create-product/create-product.model';
import { UpdateProductDTO } from '@/application/products/update-product/update-product.model';
import { PaginationRepoParams } from '@/infrastructure/types/pagination';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { ProductWithInclude } from '@/persistence/repositories/products/product/product.include';

/** Product ranked by order history (distinct orders, then units sold). */
export type ProductMostOrderedRow = {
  product: ProductWithInclude;
  orderCount: number;
  unitsSold: number;
};

export interface IProductRepository {
  create(data: CreateProductDTO): Promise<ProductWithInclude>;
  update(id: string, data: UpdateProductDTO): Promise<ProductWithInclude>;

  getById(id: string): Promise<ProductWithInclude | null>;
  getBySku(sku: string): Promise<ProductWithInclude | null>;
  getAll(activeOnly?: boolean): Promise<ProductWithInclude[]>;
  getPaginated(
    params: PaginationRepoParams<Prisma.ProductWhereInput, Prisma.ProductOrderByWithRelationInput>,
  ): Promise<{ data: ProductWithInclude[]; total: number }>;
  /** Active products ranked by distinct order count, then units sold. */
  getMostOrdered(limit: number): Promise<ProductMostOrderedRow[]>;
}