import { useQuery } from '@tanstack/react-query';
import { CATEGORIES_APIS } from '../apis/CategoriesApis';
import { CategoriesKeys } from '../apis/CategoriesKeys';

export function useCategories(onlyActive: boolean) {
  return useQuery({
    queryKey: [...CategoriesKeys.all, onlyActive],
    queryFn: () => CATEGORIES_APIS.getAll(onlyActive),
  });
}
