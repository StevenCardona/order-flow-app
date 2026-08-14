import { useMutation, useQueryClient } from '@tanstack/react-query';
import { USERS_APIS } from '../apis/UsersApis';
import { UsersKeys } from '../apis/UsersKeys';
import type { UpdateUserDTO } from '../types/Users';

interface Request {
  userId: string;
  body: UpdateUserDTO;
}

export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: Request) => USERS_APIS.update(request.userId, request.body),

    onSuccess: (_data, { userId }) => {
      queryClient.invalidateQueries({ queryKey: UsersKeys.all });
      queryClient.invalidateQueries({ queryKey: UsersKeys.paginatedRoot });
      queryClient.invalidateQueries({ queryKey: UsersKeys.detail(userId) });
    },
  });
}
