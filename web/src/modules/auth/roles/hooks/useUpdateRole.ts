import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ROLES_APIS } from '../apis/RolesApis';
import { RolesKeys } from '../apis/RolesKeys';
import type { UpdateRoleDTO } from '../types/Roles';

interface Request {
  roleId: string;
  body: UpdateRoleDTO;
}

export function useUpdateRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: Request) => ROLES_APIS.update(request.roleId, request.body),

    onSuccess: (_data, { roleId }) => {
      queryClient.invalidateQueries({ queryKey: RolesKeys.all });
      queryClient.invalidateQueries({ queryKey: RolesKeys.detail(roleId) });
    },
  });
}
