import { CreateCategoryDTO } from '@/application/categories/create-category/create-category.model';
import { UpdateCategoryDTO } from '@/application/categories/update-category/update-category.model';
import type { Category } from '@/domain/categories/category.entity';

export interface ICategoryRepository {
  create(data: CreateCategoryDTO): Promise<Category>;
  update(id: string, data: UpdateCategoryDTO): Promise<Category>;

  getById(id: string): Promise<Category | null>;
  getByName(name: string): Promise<Category | null>;
  getAll(activeOnly?: boolean): Promise<Category[]>;
}
