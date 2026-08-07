import { ProductResponseDTO } from './product.response';

/** Product response enriched with order-history ranking metrics. */
export interface PopularProductResponseDTO extends ProductResponseDTO {
  /** Number of distinct orders that include this product. */
  orderCount: number;
  /** Total units sold across all order lines. */
  unitsSold: number;
}
