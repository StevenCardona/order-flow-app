import { ConflictError, NotFoundError } from '@/infrastructure/errors';
import type { Product } from '@/domain/products/product.entity';
import { ICategoryRepository, IProductRepository } from '@/infrastructure/ports';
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
   * @returns Updated product with includes loaded
   */
  async execute(id: string, data: UpdateProductDTO): Promise<Product> {
    // Validate product exists
    const existing = await this.repository.getById(id);
    if (!existing) {
      throw new NotFoundError('No se encontrÃ³ el producto.');
    }

    // Validate category when changed
    if (data.categoryId !== undefined && data.categoryId !== existing.categoryId) {
      const category = await this.categoryRepository.getById(data.categoryId);
      if (!category) {
        throw new NotFoundError('No se encontrÃ³ la categorÃ­a.');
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
    return this.repository.update(id, data);
  }
}
