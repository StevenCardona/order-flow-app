import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { PaginationParams } from '@/lib/pagination';
import { USERS_APIS } from '../apis/UsersApis';
import { UsersKeys } from '../apis/UsersKeys';
import type { UsersListFilters } from '../types/UserPaginated';

export function usePaginatedUsers(params: PaginationParams<UsersListFilters>) {
  return useQuery({
    queryKey: UsersKeys.paginated(params),
    queryFn: () => USERS_APIS.getPaginated(params),
    placeholderData: keepPreviousData,
  });
}
