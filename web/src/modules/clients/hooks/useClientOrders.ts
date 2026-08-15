import { useQuery } from '@tanstack/react-query';
import { CLIENTS_APIS } from '../apis/ClientsApis';
import { ClientsKeys } from '../apis/ClientsKeys';

export function useClientOrders(id: string) {
  return useQuery({
    queryKey: ClientsKeys.orders(id),
    queryFn: () => CLIENTS_APIS.getOrders(id),
    enabled: !!id,
  });
}
