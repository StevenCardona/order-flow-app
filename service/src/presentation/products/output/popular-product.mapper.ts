import type { ProductMostOrdered } from '@/domain/products/product.entity';
import { toProductResponse } from './product.mapper';
import { PopularProductResponseDTO } from './popular-product.response';

/** Maps a ranked domain product row to the popular-products API response DTO. */
export function toPopularProductResponse(row: ProductMostOrdered): PopularProductResponseDTO {
  return {
    ...toProductResponse(row.product),
    orderCount: row.orderCount,
    unitsSold: row.unitsSold,
  };
}
