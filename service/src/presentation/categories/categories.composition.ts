import { CreateCategoryUseCase } from '@/application/categories/create-category/create-category.usecase';
import { GetCategoryByIdUseCase } from '@/application/categories/get-category-by-id/get-category-by-id.usecase';
import { GetCategoryListUseCase } from '@/application/categories/get-category-list/get-category-list.usecase';
import { UpdateCategoryUseCase } from '@/application/categories/update-category/update-category.usecase';
import { CategoryRepository } from '@/persistence/repositories/categories/category/category.repository';
import { CategoriesController } from './categories.controller';

const categoryRepository = new CategoryRepository();

const getCategoryListUseCase = new GetCategoryListUseCase(categoryRepository);
const getCategoryByIdUseCase = new GetCategoryByIdUseCase(categoryRepository);
const createCategoryUseCase = new CreateCategoryUseCase(categoryRepository);
const updateCategoryUseCase = new UpdateCategoryUseCase(categoryRepository);

export const categoriesController = new CategoriesController(
  getCategoryListUseCase,
  getCategoryByIdUseCase,
  createCategoryUseCase,
  updateCategoryUseCase,
);
