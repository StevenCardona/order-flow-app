import { ConflictError } from '@/infrastructure/errors';
import type { Category } from '@/domain/categories/category.entity';
import { ICategoryRepository } from '@/infrastructure/ports';
import { CreateCategoryDTO } from './create-category.model';

export class CreateCategoryUseCase {
  constructor(private readonly repository: ICategoryRepository) {}

  /**
   * Creates a category after ensuring its name is unique.
   * @param data - Incoming create-category payload from the API.
   * @returns Created category with audit includes.
   */
  async execute(data: CreateCategoryDTO): Promise<Category> {
    const existing = await this.repository.getByName(data.name);

    if (existing) {
      throw new ConflictError(`Ya existe una categoría con el nombre ${data.name}.`);
    }

    return this.repository.create(data);
  }
}
