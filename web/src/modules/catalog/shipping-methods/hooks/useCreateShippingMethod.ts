import { useMutation, useQueryClient } from '@tanstack/react-query';
import { SHIPPING_METHODS_APIS } from '../apis/ShippingMethodsApis';
import { ShippingMethodsKeys } from '../apis/ShippingMethodsKeys';
import type { CreateShippingMethodDTO } from '../types/ShippingMethods';

export function useCreateShippingMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateShippingMethodDTO) => SHIPPING_METHODS_APIS.create(body),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ShippingMethodsKeys.all });
      queryClient.invalidateQueries({ queryKey: ShippingMethodsKeys.paginatedRoot });
    },
  });
}
