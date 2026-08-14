import { api } from '@/lib/apis/api';
import type { Category, CreateCategoryDTO, UpdateCategoryDTO } from '../types/Categories';

const BASE_API = '/api/v1/categories';

export const CATEGORIES_APIS = {
  getAll: (onlyActive: boolean) => api.get<Category[]>(`${BASE_API}?isActive=${onlyActive}`),
  get: (categoryId: string) => api.get<Category | null>(`${BASE_API}/${categoryId}`),
  update: (categoryId: string, category: UpdateCategoryDTO) =>
    api.patch<Category | null>(`${BASE_API}/${categoryId}`, category),
  create: (category: CreateCategoryDTO) => api.post<Category>(BASE_API, category),
};
