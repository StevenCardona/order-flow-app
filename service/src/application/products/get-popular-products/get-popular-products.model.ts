/** Input for listing the most ordered products. */
export interface GetPopularProductsRequest {
  /** Max items to return (clamped in the use case). Defaults to 10. */
  limit?: number;
}
