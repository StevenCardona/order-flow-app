import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CATEGORIES_APIS } from '../apis/CategoriesApis';
import { CategoriesKeys } from '../apis/CategoriesKeys';
import type { CreateCategoryDTO } from '../types/Categories';

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateCategoryDTO) => CATEGORIES_APIS.create(body),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CategoriesKeys.all });
    },
  });
}
