import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PRODUCTS_APIS } from '../apis/ProductsApis';
import { ProductsKeys } from '../apis/ProductsKeys';
import type { UpdateProductDTO } from '../types/Products';

interface Request {
  id: string;
  body: UpdateProductDTO;
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: Request) => PRODUCTS_APIS.update(request.id, request.body),

    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: ProductsKeys.all });
      queryClient.invalidateQueries({ queryKey: ProductsKeys.paginatedRoot });
      queryClient.invalidateQueries({ queryKey: ProductsKeys.detail(id) });
    },
  });
}
