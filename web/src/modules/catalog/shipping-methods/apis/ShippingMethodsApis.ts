import { api } from '@/lib/apis/api';
import { buildPaginationQuery, type PaginationParams } from '@/lib/pagination';
import type { CreateShippingMethodDTO, ShippingMethod, UpdateShippingMethodDTO } from '../types/ShippingMethods';
import type { ShippingMethodPaginated, ShippingMethodsListFilters } from '../types/ShippingMethodPaginated';

const BASE_API = '/api/v1/shipping-methods';

export const SHIPPING_METHODS_APIS = {
  getPaginated: (params: PaginationParams<ShippingMethodsListFilters>) =>
    api.get<ShippingMethodPaginated>(`${BASE_API}/paginated?${buildPaginationQuery(params)}`),

  getAll: (onlyActive: boolean) => api.get<ShippingMethod[]>(`${BASE_API}?isActive=${onlyActive}`),
  get: (id: string) => api.get<ShippingMethod | null>(`${BASE_API}/${id}`),
  update: (id: string, body: UpdateShippingMethodDTO) =>
    api.patch<ShippingMethod | null>(`${BASE_API}/${id}`, body),
  create: (body: CreateShippingMethodDTO) => api.post<ShippingMethod>(BASE_API, body),
};
