import { IProductRepository } from '@/persistence/types/interfaces/products/iproduct.repository';
import { toProductResponse } from '../shared/product.mapper';
import { ProductResponseDTO } from '../shared/product.response';

export class GetProductListUseCase {
  constructor(private readonly repository: IProductRepository) {}

  /**
   * Lists all products, optionally filtered to active ones.
   * @param activeOnly - When true, returns only active products
   * @returns Array of product response DTOs
   */
  async execute(activeOnly = false): Promise<ProductResponseDTO[]> {
    // Load products
    const products = await this.repository.getAll(activeOnly);
    // Map to response DTOs
    return products.map(toProductResponse);
  }
}
