import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CreateUserDTO } from '../types/Users';
import { USERS_APIS } from '../apis/UsersApis';
import { UsersKeys } from '../apis/UsersKeys';

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateUserDTO) => USERS_APIS.create(body),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: UsersKeys.all });
      queryClient.invalidateQueries({ queryKey: UsersKeys.paginatedRoot });
    },
  });
}
