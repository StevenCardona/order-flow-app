import { ICategoryRepository } from '@/persistence/types/interfaces/categories/icategory.repository';
import { toCategoryResponse } from '../shared/category.mapper';
import { CategoryResponseDTO } from '../shared/category.response';

export class GetCategoryListUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  async execute(activeOnly = false): Promise<CategoryResponseDTO[]> {
    const categories = await this.repository.getAll(activeOnly);
    return categories.map(toCategoryResponse);
  }
}
