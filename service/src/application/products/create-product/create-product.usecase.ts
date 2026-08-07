import { ConflictError, NotFoundError } from '@/infrastructure/errors';
import type { Product } from '@/domain/products/product.entity';
import { ICategoryRepository, IProductRepository } from '@/infrastructure/ports';
import { CreateProductDTO } from './create-product.model';

export class CreateProductUseCase {
  constructor(
    private readonly repository: IProductRepository,
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  /**
   * Creates a new product after validating category and SKU uniqueness.
   * @param data - Product creation payload
   * @returns Created product with includes loaded
   */
  async execute(data: CreateProductDTO): Promise<Product> {
    // Validate category exists
    const category = await this.categoryRepository.getById(data.categoryId);
    if (!category) {
      throw new NotFoundError('No se encontrÃ³ la categorÃ­a.');
    }

    // Validate SKU uniqueness
    const existingSku = await this.repository.getBySku(data.sku);
    if (existingSku) {
      throw new ConflictError(`Ya existe un producto con el SKU ${data.sku}.`);
    }

    // Persist product
    return this.repository.create(data);
  }
}
