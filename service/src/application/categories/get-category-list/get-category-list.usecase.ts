import { ICategoryRepository } from '@/persistence/types/interfaces/categories/icategory.repository';
import { toCategoryResponse } from '../shared/category.mapper';
import { CategoryResponseDTO } from '../shared/category.response';

export class GetCategoryListUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  /**
   * Lists all categories, optionally restricted to active ones.
   * @param activeOnly - When true, returns only active categories.
   * @returns Mapped category response DTOs for the controller.
   */
  async execute(activeOnly = false): Promise<CategoryResponseDTO[]> {
    // Load categories from persistence.
    const categories = await this.repository.getAll(activeOnly);

    // Map each entity to the API response DTO.
    return categories.map(toCategoryResponse);
  }
}
