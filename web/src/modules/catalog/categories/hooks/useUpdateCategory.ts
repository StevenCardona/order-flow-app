import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CATEGORIES_APIS } from '../apis/CategoriesApis';
import { CategoriesKeys } from '../apis/CategoriesKeys';
import type { UpdateCategoryDTO } from '../types/Categories';

interface Request {
  categoryId: string;
  body: UpdateCategoryDTO;
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: Request) => CATEGORIES_APIS.update(request.categoryId, request.body),

    onSuccess: (_data, { categoryId }) => {
      queryClient.invalidateQueries({ queryKey: CategoriesKeys.all });
      queryClient.invalidateQueries({ queryKey: CategoriesKeys.detail(categoryId) });
    },
  });
}
