import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IProductRepository } from '@/persistence/types/interfaces/products/iproduct.repository';
import { toProductResponse } from '../shared/product.mapper';
import { ProductResponseDTO } from '../shared/product.response';

export class GetProductByIdUseCase {
  constructor(private readonly repository: IProductRepository) {}

  async execute(id: string): Promise<ProductResponseDTO> {
    const product = await this.repository.getById(id);

    if (!product) {
      throw new NotFoundError('No se encontró el producto.');
    }

    return toProductResponse(product);
  }
}
