import { CreateProductDTO } from '@/application/products/create-product/create-product.model';
import { UpdateProductDTO } from '@/application/products/update-product/update-product.model';
import { IPaginateRepoParams } from '@/infrastructure/types/paginate-request';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { ProductWithInclude } from '@/persistence/repositories/products/product/product.include';

export interface IProductRepository {
  create(data: CreateProductDTO): Promise<ProductWithInclude>;
  update(id: string, data: UpdateProductDTO): Promise<ProductWithInclude>;

  getById(id: string): Promise<ProductWithInclude | null>;
  getBySku(sku: string): Promise<ProductWithInclude | null>;
  getAll(activeOnly?: boolean): Promise<ProductWithInclude[]>;
  getPaginated(
    params: IPaginateRepoParams<Prisma.ProductWhereInput, Prisma.ProductOrderByWithRelationInput>,
  ): Promise<{ data: ProductWithInclude[]; total: number }>;
}
