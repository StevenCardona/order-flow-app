import { useQuery } from '@tanstack/react-query';
import { PRODUCTS_APIS } from '../apis/ProductsApis';
import { ProductsKeys } from '../apis/ProductsKeys';

export function useProduct(id: string) {
  return useQuery({
    queryKey: ProductsKeys.detail(id),
    queryFn: () => PRODUCTS_APIS.get(id),
    enabled: !!id,
  });
}
