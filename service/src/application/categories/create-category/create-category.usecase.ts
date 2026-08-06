import { ConflictError } from '@/infrastructure/errors/app-errors';
import { ICategoryRepository } from '@/persistence/types/interfaces/categories/icategory.repository';
import { toCategoryResponse } from '../shared/category.mapper';
import { CategoryResponseDTO } from '../shared/category.response';
import { CreateCategoryDTO } from './create-category.model';

export class CreateCategoryUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  /**
   * Creates a category after ensuring its name is unique.
   * @param data - Incoming create-category payload from the API.
   * @returns Mapped category response DTO for the controller.
   */
  async execute(data: CreateCategoryDTO): Promise<CategoryResponseDTO> {
    // Ensure the category name is not already taken.
    const existing = await this.repository.getByName(data.name);

    if (existing) {
      throw new ConflictError(`Ya existe una categoría con el nombre ${data.name}.`);
    }

    // Persist the new category.
    const category = await this.repository.create(data);

    // Map the persisted entity to the API response DTO.
    return toCategoryResponse(category);
  }
}
