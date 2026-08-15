import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CLIENTS_APIS } from '../apis/ClientsApis';
import { ClientsKeys } from '../apis/ClientsKeys';
import type { CreateClientDTO } from '../types/Clients';

export function useCreateClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateClientDTO) => CLIENTS_APIS.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ClientsKeys.all });
      queryClient.invalidateQueries({ queryKey: ClientsKeys.paginatedRoot });
    },
  });
}
