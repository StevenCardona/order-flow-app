import { useQuery } from '@tanstack/react-query';
import { ROLES_APIS } from '../apis/RolesApis';
import { RolesKeys } from '../apis/RolesKeys';

export function useRole(roleId: string) {
  return useQuery({
    queryKey: RolesKeys.detail(roleId),
    queryFn: () => ROLES_APIS.get(roleId),
    enabled: !!roleId,
  });
}
