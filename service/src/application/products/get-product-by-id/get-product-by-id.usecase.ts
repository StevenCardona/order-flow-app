import { NotFoundError } from '@/infrastructure/errors';
import type { Product } from '@/domain/products/product.entity';
import { IProductRepository } from '@/infrastructure/ports';

export class GetProductByIdUseCase {
  constructor(private readonly repository: IProductRepository) {}

  /**
   * Retrieves a product by ID.
   * @param id - Product ID
   * @returns Product with includes loaded
   */
  async execute(id: string): Promise<Product> {
    // Load product
    const product = await this.repository.getById(id);

    // Validate product exists
    if (!product) {
      throw new NotFoundError('No se encontró el producto.');
    }

    return product;
  }
}
