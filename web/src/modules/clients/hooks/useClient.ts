import { useQuery } from '@tanstack/react-query';
import { CLIENTS_APIS } from '../apis/ClientsApis';
import { ClientsKeys } from '../apis/ClientsKeys';

export function useClient(id: string) {
  return useQuery({
    queryKey: ClientsKeys.detail(id),
    queryFn: () => CLIENTS_APIS.get(id),
    enabled: !!id,
  });
}
