/** Product summary embedded on each order line in detail responses. */
export interface OrderItemProductResponseDTO {
  id: string;
  name: string;
  sku: string;
  imageUrl: string | null;
  price: string;
}

/** Order line item API response DTO. */
export interface OrderItemResponseDTO {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  unitPrice: string;
  totalPrice: string;
  observations: string | null;
  variants: Record<string, unknown> | null;
  product: OrderItemProductResponseDTO;
  createdBy: string;
  createdByName: string | null;
  createdAt: Date;
  updatedBy: string | null;
  updatedByName: string | null;
  updatedAt: Date | null;
}
