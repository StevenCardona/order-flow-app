import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { ICategoryRepository } from '@/persistence/types/interfaces/categories/icategory.repository';
import { toCategoryResponse } from '../shared/category.mapper';
import { CategoryResponseDTO } from '../shared/category.response';

export class GetCategoryByIdUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  /**
   * Loads a single category by id.
   * @param id - Category identifier to fetch.
   * @returns Mapped category response DTO for the controller.
   */
  async execute(id: string): Promise<CategoryResponseDTO> {
    // Load the category by id.
    const category = await this.repository.getById(id);

    if (!category) {
      throw new NotFoundError('No se encontró la categoría.');
    }

    // Map the entity to the API response DTO.
    return toCategoryResponse(category);
  }
}
