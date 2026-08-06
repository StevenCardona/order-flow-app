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

  async execute(data: CreateProductDTO): Promise<ProductResponseDTO> {
    const category = await this.categoryRepository.getById(data.categoryId);
    if (!category) {
      throw new NotFoundError('No se encontró la categoría.');
    }

    const existingSku = await this.repository.getBySku(data.sku);
    if (existingSku) {
      throw new ConflictError(`Ya existe un producto con el SKU ${data.sku}.`);
    }

    const product = await this.repository.create(data);
    return toProductResponse(product);
  }
}
