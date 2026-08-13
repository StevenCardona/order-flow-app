import { useQuery } from '@tanstack/react-query';
import { ROLES_APIS } from '../apis/RolesApis';
import { RolesKeys } from '../apis/RolesKeys';

export function useRoles(onlyActive: boolean) {
  return useQuery({
    queryKey: [...RolesKeys.all, onlyActive],
    queryFn: () => ROLES_APIS.getAll(onlyActive),
  });
}
