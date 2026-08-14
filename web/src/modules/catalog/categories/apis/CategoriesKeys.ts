export const CategoriesKeys = {
  all: ['categories'] as const,
  detail: (id: string) => ['categories', id] as const,
};
