import { NotFoundError } from '@/infrastructure/errors';
import type { Category } from '@/domain/categories/category.entity';
import { ICategoryRepository } from '@/infrastructure/ports';

export class GetCategoryByIdUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  /**
   * Loads a single category by id.
   * @param id - Category identifier to fetch.
   * @returns Category with audit includes.
   */
  async execute(id: string): Promise<Category> {
    const category = await this.repository.getById(id);

    if (!category) {
      throw new NotFoundError('No se encontró la categoría.');
    }

    return category;
  }
}
