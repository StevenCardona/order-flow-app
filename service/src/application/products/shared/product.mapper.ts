import { ProductWithInclude } from '@/persistence/repositories/products/product/product.include';
import { ProductResponseDTO } from './product.response';
import { decimalToString } from '@/infrastructure/utils';

/**
 * Maps a product entity to ProductResponseDTO.
 * Converts Decimal fields (price, comparedPrice, weight) to string for JSON-safe responses.
 */
export function toProductResponse(product: ProductWithInclude): ProductResponseDTO {
  return {
    id: product.id,
    categoryId: product.categoryId,
    category: {
      id: product.category.id,
      name: product.category.name,
    },
    name: product.name,
    description: product.description,
    sku: product.sku,
    stock: product.stock,
    price: product.price.toString(),
    comparedPrice: decimalToString(product.comparedPrice),
    weight: decimalToString(product.weight),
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
