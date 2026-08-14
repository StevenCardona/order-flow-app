import type { CreateProductDTO, UpdateProductDTO } from '../types/Products';
import type { CreateProductFormValues, UpdateProductFormValues } from '../types/productFormSchema';

function emptyToNull(value?: string) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function parseStock(value?: string) {
  if (!value?.trim()) return 0;
  return Number(value);
}

export function toCreateProductDTO(values: CreateProductFormValues): CreateProductDTO {
  return {
    categoryId: values.categoryId,
    name: values.name.trim(),
    description: emptyToNull(values.description),
    sku: values.sku.trim(),
    stock: parseStock(values.stock),
    price: values.price,
    comparedPrice: emptyToNull(values.comparedPrice),
    weight: emptyToNull(values.weight),
    isFragile: values.isFragile,
    imageUrl: emptyToNull(values.imageUrl),
  };
}

export function toUpdateProductDTO(values: UpdateProductFormValues): UpdateProductDTO {
  return {
    ...toCreateProductDTO(values),
    isActive: values.isActive,
  };
}
