import { ConflictError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { ICategoryRepository } from '@/persistence/types/interfaces/categories/icategory.repository';
import { IProductRepository } from '@/persistence/types/interfaces/products/iproduct.repository';
import { toProductResponse } from '../shared/product.mapper';
import { ProductResponseDTO } from '../shared/product.response';
import { UpdateProductDTO } from './update-product.model';

export class UpdateProductUseCase {
  constructor(
    private readonly repository: IProductRepository,
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  /**
   * Updates an existing product after validating presence, category, and SKU.
   * @param id - Product ID
   * @param data - Partial update payload
   * @returns Updated product response DTO
   */
  async execute(id: string, data: UpdateProductDTO): Promise<ProductResponseDTO> {
    // Validate product exists
    const existing = await this.repository.getById(id);
    if (!existing) {
      throw new NotFoundError('No se encontró el producto.');
    }

    // Validate category when changed
    if (data.categoryId !== undefined && data.categoryId !== existing.categoryId) {
      const category = await this.categoryRepository.getById(data.categoryId);
      if (!category) {
        throw new NotFoundError('No se encontró la categoría.');
      }
    }

    // Validate SKU uniqueness when changed
    if (data.sku !== undefined && data.sku !== existing.sku) {
      const withSameSku = await this.repository.getBySku(data.sku);
      if (withSameSku && withSameSku.id !== id) {
        throw new ConflictError(`Ya existe un producto con el SKU ${data.sku}.`);
      }
    }

    // Persist update
    const product = await this.repository.update(id, data);
    // Map to response DTO
    return toProductResponse(product);
  }
}
