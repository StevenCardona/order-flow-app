import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { PaginationParams } from '@/lib/pagination';
import { PRODUCTS_APIS } from '../apis/ProductsApis';
import { ProductsKeys } from '../apis/ProductsKeys';
import type { ProductsListFilters } from '../types/ProductPaginated';

export function usePaginatedProducts(params: PaginationParams<ProductsListFilters>) {
  return useQuery({
    queryKey: ProductsKeys.paginated(params),
    queryFn: () => PRODUCTS_APIS.getPaginated(params),
    placeholderData: keepPreviousData,
  });
}
