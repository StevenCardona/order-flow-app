import { useQuery } from '@tanstack/react-query';
import { USERS_APIS } from '../apis/UsersApis';
import { UsersKeys } from '../apis/UsersKeys';

export function useUser(userId: string) {
  return useQuery({
    queryKey: UsersKeys.detail(userId),
    queryFn: () => USERS_APIS.get(userId),
    enabled: !!userId,
  });
}
