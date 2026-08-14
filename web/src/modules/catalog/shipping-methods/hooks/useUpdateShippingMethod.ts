import { useMutation, useQueryClient } from '@tanstack/react-query';
import { SHIPPING_METHODS_APIS } from '../apis/ShippingMethodsApis';
import { ShippingMethodsKeys } from '../apis/ShippingMethodsKeys';
import type { UpdateShippingMethodDTO } from '../types/ShippingMethods';

interface Request {
  id: string;
  body: UpdateShippingMethodDTO;
}

export function useUpdateShippingMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: Request) => SHIPPING_METHODS_APIS.update(request.id, request.body),

    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: ShippingMethodsKeys.all });
      queryClient.invalidateQueries({ queryKey: ShippingMethodsKeys.paginatedRoot });
      queryClient.invalidateQueries({ queryKey: ShippingMethodsKeys.detail(id) });
    },
  });
}
