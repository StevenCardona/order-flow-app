import { ConflictError } from '@/infrastructure/errors/app-errors';
import { ICategoryRepository } from '@/persistence/types/interfaces/categories/icategory.repository';
import { toCategoryResponse } from '../shared/category.mapper';
import { CategoryResponseDTO } from '../shared/category.response';
import { CreateCategoryDTO } from './create-category.model';

export class CreateCategoryUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  async execute(data: CreateCategoryDTO): Promise<CategoryResponseDTO> {
    const existing = await this.repository.getByName(data.name);

    if (existing) {
      throw new ConflictError(`Ya existe una categoría con el nombre ${data.name}.`);
    }

    const category = await this.repository.create(data);
    return toCategoryResponse(category);
  }
}
