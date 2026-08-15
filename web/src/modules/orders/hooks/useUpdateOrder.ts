import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ORDERS_APIS } from '../apis/OrdersApis';
import { OrdersKeys } from '../apis/OrdersKeys';
import type { UpdateOrderDTO } from '../types/Orders';

interface Request {
  orderId: string;
  body: UpdateOrderDTO;
}

export function useUpdateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: Request) => ORDERS_APIS.update(request.orderId, request.body),
    onSuccess: (_data, { orderId }) => {
      queryClient.invalidateQueries({ queryKey: OrdersKeys.paginatedRoot });
      queryClient.invalidateQueries({ queryKey: OrdersKeys.detail(orderId) });
    },
  });
}
