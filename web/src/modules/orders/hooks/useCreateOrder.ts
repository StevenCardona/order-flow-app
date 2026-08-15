import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ORDERS_APIS } from '../apis/OrdersApis';
import { OrdersKeys } from '../apis/OrdersKeys';
import type { CreateOrderDTO } from '../types/Orders';

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateOrderDTO) => ORDERS_APIS.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: OrdersKeys.paginatedRoot });
    },
  });
}
