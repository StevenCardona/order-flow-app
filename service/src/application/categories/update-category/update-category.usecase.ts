import { ConflictError, NotFoundError } from '@/infrastructure/errors';
import type { Category } from '@/domain/categories/category.entity';
import { ICategoryRepository } from '@/infrastructure/ports';
import { UpdateCategoryDTO } from './update-category.model';

export class UpdateCategoryUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  /**
   * Updates a category after validating existence and name uniqueness.
   * @param id - Category identifier to update.
   * @param data - Partial update payload from the API.
   * @returns Updated category with audit includes.
   */
  async execute(id: string, data: UpdateCategoryDTO): Promise<Category> {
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

    return this.repository.update(id, data);
  }
}
