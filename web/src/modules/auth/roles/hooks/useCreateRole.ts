import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ROLES_APIS } from '../apis/RolesApis';
import { RolesKeys } from '../apis/RolesKeys';
import type { CreateRoleDTO } from '../types/Roles';

export function useCreateRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateRoleDTO) => ROLES_APIS.create(body),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RolesKeys.all });
    },
  });
}
