import { api } from '@/lib/apis/api';
import { buildPaginationQuery, type PaginationParams } from '@/lib/pagination';
import type { ProductPaginated, ProductsListFilters } from '../types/ProductPaginated';
import type { CreateProductDTO, Product, UpdateProductDTO } from '../types/Products';

const BASE_API = '/api/v1/products';

export const PRODUCTS_APIS = {
  getPaginated: (params: PaginationParams<ProductsListFilters>) =>
    api.get<ProductPaginated>(`${BASE_API}/paginated?${buildPaginationQuery(params)}`),

  getAll: (onlyActive: boolean) => api.get<Product[]>(`${BASE_API}?isActive=${onlyActive}`),
  get: (id: string) => api.get<Product | null>(`${BASE_API}/${id}`),
  update: (id: string, body: UpdateProductDTO) => api.patch<Product | null>(`${BASE_API}/${id}`, body),
  create: (body: CreateProductDTO) => api.post<Product>(BASE_API, body),
};
