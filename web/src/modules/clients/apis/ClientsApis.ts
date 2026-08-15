import { api } from '@/lib/apis/api';
import { buildPaginationQuery, type PaginationParams } from '@/lib/pagination';
import type { ClientPaginated, ClientsListFilters } from '../types/ClientPaginated';
import type { Client, ClientWithOrders, CreateClientDTO, UpdateClientDTO } from '../types/Clients';

const BASE_API = '/api/v1/clients';

export const CLIENTS_APIS = {
  getPaginated: (params: PaginationParams<ClientsListFilters>) =>
    api.get<ClientPaginated>(`${BASE_API}/paginated?${buildPaginationQuery(params)}`),

  getAll: (onlyActive: boolean) => api.get<Client[]>(`${BASE_API}?isActive=${onlyActive}`),
  get: (id: string) => api.get<Client | null>(`${BASE_API}/${id}`),
  getOrders: (id: string) => api.get<ClientWithOrders>(`${BASE_API}/${id}/orders`),
  create: (body: CreateClientDTO) => api.post<Client>(BASE_API, body),
  update: (id: string, body: UpdateClientDTO) => api.patch<Client>(`${BASE_API}/${id}`, body),
};
