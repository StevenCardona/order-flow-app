import { useQuery } from '@tanstack/react-query';
import { CATEGORIES_APIS } from '../apis/CategoriesApis';
import { CategoriesKeys } from '../apis/CategoriesKeys';

export function useCategory(categoryId: string) {
  return useQuery({
    queryKey: CategoriesKeys.detail(categoryId),
    queryFn: () => CATEGORIES_APIS.get(categoryId),
    enabled: !!categoryId,
  });
}
