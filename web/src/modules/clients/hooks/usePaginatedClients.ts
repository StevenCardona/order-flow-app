import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { PaginationParams } from '@/lib/pagination';
import { CLIENTS_APIS } from '../apis/ClientsApis';
import { ClientsKeys } from '../apis/ClientsKeys';
import type { ClientsListFilters } from '../types/ClientPaginated';

export function usePaginatedClients(params: PaginationParams<ClientsListFilters>) {
  return useQuery({
    queryKey: ClientsKeys.paginated(params),
    queryFn: () => CLIENTS_APIS.getPaginated(params),
    placeholderData: keepPreviousData,
  });
}
