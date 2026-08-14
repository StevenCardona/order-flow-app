import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { PaginationParams } from '@/lib/pagination';
import { SHIPPING_METHODS_APIS } from '../apis/ShippingMethodsApis';
import { ShippingMethodsKeys } from '../apis/ShippingMethodsKeys';
import type { ShippingMethodsListFilters } from '../types/ShippingMethodPaginated';

export function usePaginatedShippingMethods(params: PaginationParams<ShippingMethodsListFilters>) {
  return useQuery({
    queryKey: ShippingMethodsKeys.paginated(params),
    queryFn: () => SHIPPING_METHODS_APIS.getPaginated(params),
    placeholderData: keepPreviousData,
  });
}
