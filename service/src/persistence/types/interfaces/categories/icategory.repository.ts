import { CreateCategoryDTO } from '@/application/categories/create-category/create-category.model';
import { UpdateCategoryDTO } from '@/application/categories/update-category/update-category.model';
import { CategoryWithAudit } from '@/persistence/repositories/categories/category/category.include';

export interface ICategoryRepository {
  create(data: CreateCategoryDTO): Promise<CategoryWithAudit>;
  update(id: string, data: UpdateCategoryDTO): Promise<CategoryWithAudit>;

  getById(id: string): Promise<CategoryWithAudit | null>;
  getByName(name: string): Promise<CategoryWithAudit | null>;
  getAll(activeOnly?: boolean): Promise<CategoryWithAudit[]>;
}
