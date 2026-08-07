import type { Category } from '@/domain/categories/category.entity';
import { ICategoryRepository } from '@/infrastructure/ports';

export class GetCategoryListUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  /**
   * Lists all categories, optionally restricted to active ones.
   * @param activeOnly - When true, returns only active categories.
   * @returns Categories with audit includes.
   */
  async execute(activeOnly = false): Promise<Category[]> {
    return this.repository.getAll(activeOnly);
  }
}
