import { IProductRepository } from '@/persistence/types/interfaces/products/iproduct.repository';
import { toProductResponse } from '../shared/product.mapper';
import { ProductResponseDTO } from '../shared/product.response';

export class GetProductListUseCase {
  constructor(private readonly repository: IProductRepository) {}

  async execute(activeOnly = false): Promise<ProductResponseDTO[]> {
    const products = await this.repository.getAll(activeOnly);
    return products.map(toProductResponse);
  }
}
