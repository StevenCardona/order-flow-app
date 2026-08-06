import { ConflictError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { ICategoryRepository } from '@/persistence/types/interfaces/categories/icategory.repository';
import { IProductRepository } from '@/persistence/types/interfaces/products/iproduct.repository';
import { toProductResponse } from '../shared/product.mapper';
import { ProductResponseDTO } from '../shared/product.response';
import { CreateProductDTO } from './create-product.model';

export class CreateProductUseCase {
  constructor(
    private readonly repository: IProductRepository,
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  /**
   * Creates a new product after validating category and SKU uniqueness.
   * @param data - Product creation payload
   * @returns Created product response DTO
   */
  async execute(data: CreateProductDTO): Promise<ProductResponseDTO> {
    // Validate category exists
    const category = await this.categoryRepository.getById(data.categoryId);
    if (!category) {
      throw new NotFoundError('No se encontró la categoría.');
    }

    // Validate SKU uniqueness
    const existingSku = await this.repository.getBySku(data.sku);
    if (existingSku) {
      throw new ConflictError(`Ya existe un producto con el SKU ${data.sku}.`);
    }

    // Persist product
    const product = await this.repository.create(data);
    // Map to response DTO
    return toProductResponse(product);
  }
}
