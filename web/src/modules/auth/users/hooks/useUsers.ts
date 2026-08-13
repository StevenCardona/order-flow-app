import { useQuery } from '@tanstack/react-query';
import { USERS_APIS } from '../apis/UsersApis';
import { UsersKeys } from '../apis/UsersKeys';

export function useUsers(onlyActive: boolean) {
  return useQuery({
    queryKey: [...UsersKeys.all, onlyActive],
    queryFn: () => USERS_APIS.getAll(onlyActive),
  });
}
