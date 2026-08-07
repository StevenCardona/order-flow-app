import type { Product } from '@/domain/products/product.entity';
import { IProductRepository } from '@/infrastructure/ports';

export class GetProductListUseCase {
  constructor(private readonly repository: IProductRepository) {}

  /**
   * Lists all products, optionally filtered to active ones.
   * @param activeOnly - When true, returns only active products
   * @returns Array of products with includes loaded
   */
  async execute(activeOnly = false): Promise<Product[]> {
    return this.repository.getAll(activeOnly);
  }
}
