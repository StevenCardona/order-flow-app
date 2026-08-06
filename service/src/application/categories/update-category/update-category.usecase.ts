import { ConflictError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { ICategoryRepository } from '@/persistence/types/interfaces/categories/icategory.repository';
import { toCategoryResponse } from '../shared/category.mapper';
import { CategoryResponseDTO } from '../shared/category.response';
import { UpdateCategoryDTO } from './update-category.model';

export class UpdateCategoryUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  async execute(id: string, data: UpdateCategoryDTO): Promise<CategoryResponseDTO> {
    const existing = await this.repository.getById(id);

    if (!existing) {
      throw new NotFoundError('No se encontró la categoría.');
    }

    if (data.name !== undefined && data.name !== existing.name) {
      const withSameName = await this.repository.getByName(data.name);
      if (withSameName && withSameName.id !== id) {
        throw new ConflictError(`Ya existe una categoría con el nombre ${data.name}.`);
      }
    }

    const category = await this.repository.update(id, data);
    return toCategoryResponse(category);
  }
}
