import { useQuery } from '@tanstack/react-query';
import { SHIPPING_METHODS_APIS } from '../apis/ShippingMethodsApis';
import { ShippingMethodsKeys } from '../apis/ShippingMethodsKeys';

export function useShippingMethod(id: string) {
  return useQuery({
    queryKey: ShippingMethodsKeys.detail(id),
    queryFn: () => SHIPPING_METHODS_APIS.get(id),
    enabled: !!id,
  });
}
