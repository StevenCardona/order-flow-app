import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ORDERS_APIS } from '../apis/OrdersApis';
import { OrdersKeys } from '../apis/OrdersKeys';
import type { CancelOrderDTO } from '../types/Orders';

interface Request {
  orderId: string;
  body: CancelOrderDTO;
}

export function useCancelOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: Request) => ORDERS_APIS.cancel(request.orderId, request.body),
    onSuccess: (_data, { orderId }) => {
      queryClient.invalidateQueries({ queryKey: OrdersKeys.paginatedRoot });
      queryClient.invalidateQueries({ queryKey: OrdersKeys.detail(orderId) });
    },
  });
}
