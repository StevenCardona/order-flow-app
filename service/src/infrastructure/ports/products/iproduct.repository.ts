import { CreateProductDTO } from '@/application/products/create-product/create-product.model';
import { UpdateProductDTO } from '@/application/products/update-product/update-product.model';
import type { ProductsPaginatedCriteria } from '@/application/products/get-products-paginated/get-products-paginated.model';
import type { Product, ProductMostOrdered } from '@/domain/products/product.entity';
import type { PaginationQuery } from '@/infrastructure/pagination';

export interface IProductRepository {
  create(data: CreateProductDTO): Promise<Product>;
  update(id: string, data: UpdateProductDTO): Promise<Product>;

  getById(id: string): Promise<Product | null>;
  getBySku(sku: string): Promise<Product | null>;
  getAll(activeOnly?: boolean): Promise<Product[]>;
  getPaginated(
    query: PaginationQuery<ProductsPaginatedCriteria>,
  ): Promise<{ data: Product[]; total: number }>;
  /** Active products ranked by distinct order count, then units sold. */
  getMostOrdered(limit: number): Promise<ProductMostOrdered[]>;
}
