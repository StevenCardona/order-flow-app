import { useQuery } from '@tanstack/react-query';
import { CLIENTS_APIS } from '../apis/ClientsApis';
import { ClientsKeys } from '../apis/ClientsKeys';

export function useClients(onlyActive: boolean) {
  return useQuery({
    queryKey: [...ClientsKeys.all, onlyActive],
    queryFn: () => CLIENTS_APIS.getAll(onlyActive),
  });
}
