import { useQuery } from '@tanstack/react-query';
import { ORDERS_APIS } from '../apis/OrdersApis';
import { OrdersKeys } from '../apis/OrdersKeys';

export function useOrder(id: string) {
  return useQuery({
    queryKey: OrdersKeys.detail(id),
    queryFn: () => ORDERS_APIS.get(id),
    enabled: !!id,
  });
}
