import { useQuery } from '@tanstack/react-query';
import { SHIPPING_METHODS_APIS } from '../apis/ShippingMethodsApis';
import { ShippingMethodsKeys } from '../apis/ShippingMethodsKeys';

export function useShippingMethods(onlyActive: boolean) {
  return useQuery({
    queryKey: [...ShippingMethodsKeys.all, onlyActive],
    queryFn: () => SHIPPING_METHODS_APIS.getAll(onlyActive),
  });
}
