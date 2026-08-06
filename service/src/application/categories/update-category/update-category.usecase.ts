import { ConflictError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { ICategoryRepository } from '@/persistence/types/interfaces/categories/icategory.repository';
import { toCategoryResponse } from '../shared/category.mapper';
import { CategoryResponseDTO } from '../shared/category.response';
import { UpdateCategoryDTO } from './update-category.model';

export class UpdateCategoryUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  /**
   * Updates a category after validating existence and name uniqueness.
   * @param id - Category identifier to update.
   * @param data - Partial update payload from the API.
   * @returns Mapped category response DTO for the controller.
   */
  async execute(id: string, data: UpdateCategoryDTO): Promise<CategoryResponseDTO> {
    // Ensure the category exists.
    const existing = await this.repository.getById(id);

    if (!existing) {
      throw new NotFoundError('No se encontró la categoría.');
    }

    // When renaming, ensure the new name is not used by another category.
    if (data.name !== undefined && data.name !== existing.name) {
      const withSameName = await this.repository.getByName(data.name);
      if (withSameName && withSameName.id !== id) {
        throw new ConflictError(`Ya existe una categoría con el nombre ${data.name}.`);
      }
    }

    // Persist the category updates.
    const category = await this.repository.update(id, data);

    // Map the persisted entity to the API response DTO.
    return toCategoryResponse(category);
  }
}
