import type { Product } from '@/domain/products/product.entity';
import { ProductResponseDTO } from './product.response';

/**
 * Maps a domain product to ProductResponseDTO.
 */
export function toProductResponse(product: Product): ProductResponseDTO {
  return {
    id: product.id,
    categoryId: product.categoryId,
    category: {
      id: product.category?.id ?? product.categoryId,
      name: product.category?.name ?? '',
    },
    name: product.name,
    description: product.description,
    sku: product.sku,
    stock: product.stock,
    price: product.price,
    comparedPrice: product.comparedPrice,
    weight: product.weight,
    isFragile: product.isFragile,
    isActive: product.isActive,
    imageUrl: product.imageUrl,
    createdBy: product.createdBy,
    createdByName: product.createdByUser?.username || null,
    createdAt: product.createdAt,
    updatedBy: product.updatedBy,
    updatedByName: product.updatedByUser?.username || null,
    updatedAt: product.updatedAt,
  };
}
