import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PRODUCTS_APIS } from '../apis/ProductsApis';
import { ProductsKeys } from '../apis/ProductsKeys';
import type { CreateProductDTO } from '../types/Products';

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateProductDTO) => PRODUCTS_APIS.create(body),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ProductsKeys.all });
      queryClient.invalidateQueries({ queryKey: ProductsKeys.paginatedRoot });
    },
  });
}
