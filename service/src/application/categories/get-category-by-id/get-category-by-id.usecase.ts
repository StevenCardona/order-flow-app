import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { ICategoryRepository } from '@/persistence/types/interfaces/categories/icategory.repository';
import { toCategoryResponse } from '../shared/category.mapper';
import { CategoryResponseDTO } from '../shared/category.response';

export class GetCategoryByIdUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  async execute(id: string): Promise<CategoryResponseDTO> {
    const category = await this.repository.getById(id);

    if (!category) {
      throw new NotFoundError('No se encontró la categoría.');
    }

    return toCategoryResponse(category);
  }
}
