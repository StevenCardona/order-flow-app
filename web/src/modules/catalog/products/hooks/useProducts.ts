import { useQuery } from '@tanstack/react-query';
import { PRODUCTS_APIS } from '../apis/ProductsApis';
import { ProductsKeys } from '../apis/ProductsKeys';

export function useProducts(onlyActive: boolean) {
  return useQuery({
    queryKey: [...ProductsKeys.all, onlyActive],
    queryFn: () => PRODUCTS_APIS.getAll(onlyActive),
  });
}
