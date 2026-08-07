import type { OrderItem } from '@/domain/orders/order-item.entity';
import { OrderItemResponseDTO } from './order-item.response';

/**
 * Maps a domain order line item to OrderItemResponseDTO.
 */
export function toOrderItemResponse(item: OrderItem): OrderItemResponseDTO {
  return {
    id: item.id,
    orderId: item.orderId,
    productId: item.productId,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
    totalPrice: item.totalPrice,
    observations: item.observations,
    variants: item.variants,
    product: {
      id: item.product?.id ?? item.productId,
      name: item.product?.name ?? '',
      sku: item.product?.sku ?? '',
      imageUrl: item.product?.imageUrl ?? null,
      price: item.product?.price ?? '0.00',
    },
    createdBy: item.createdBy,
    createdByName: item.createdByUser?.username || null,
    createdAt: item.createdAt,
    updatedBy: item.updatedBy,
    updatedByName: item.updatedByUser?.username || null,
    updatedAt: item.updatedAt,
  };
}
