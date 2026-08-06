import { ProductResponseDTO } from '../shared/product.response';

/** Product response enriched with order-history ranking metrics. */
export interface PopularProductResponseDTO extends ProductResponseDTO {
  /** Number of distinct orders that include this product. */
  orderCount: number;
  /** Total units sold across all order lines. */
  unitsSold: number;
}

/** Input for listing the most ordered products. */
export interface GetPopularProductsRequest {
  /** Max items to return (clamped in the use case). Defaults to 10. */
  limit?: number;
}
