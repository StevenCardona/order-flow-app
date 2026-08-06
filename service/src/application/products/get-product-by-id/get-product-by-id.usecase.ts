import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IProductRepository } from '@/persistence/types/interfaces/products/iproduct.repository';
import { toProductResponse } from '../shared/product.mapper';
import { ProductResponseDTO } from '../shared/product.response';

export class GetProductByIdUseCase {
  constructor(private readonly repository: IProductRepository) {}

  /**
   * Retrieves a product by ID.
   * @param id - Product ID
   * @returns Product response DTO
   */
  async execute(id: string): Promise<ProductResponseDTO> {
    // Load product
    const product = await this.repository.getById(id);

    // Validate product exists
    if (!product) {
      throw new NotFoundError('No se encontró el producto.');
    }

    // Map to response DTO
    return toProductResponse(product);
  }
}
