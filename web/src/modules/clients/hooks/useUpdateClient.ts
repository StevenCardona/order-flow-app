import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CLIENTS_APIS } from '../apis/ClientsApis';
import { ClientsKeys } from '../apis/ClientsKeys';
import type { UpdateClientDTO } from '../types/Clients';

interface Request {
  clientId: string;
  body: UpdateClientDTO;
}

export function useUpdateClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: Request) => CLIENTS_APIS.update(request.clientId, request.body),
    onSuccess: (_data, { clientId }) => {
      queryClient.invalidateQueries({ queryKey: ClientsKeys.all });
      queryClient.invalidateQueries({ queryKey: ClientsKeys.paginatedRoot });
      queryClient.invalidateQueries({ queryKey: ClientsKeys.detail(clientId) });
      queryClient.invalidateQueries({ queryKey: ClientsKeys.orders(clientId) });
    },
  });
}
