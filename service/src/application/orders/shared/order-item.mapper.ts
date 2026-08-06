import type { OrderItemWithAudit } from '@/persistence/repositories/orders/order/order.include';
import type { OrderItemResponseDTO } from './order-item.response';

export function toOrderItemResponse(item: OrderItemWithAudit): OrderItemResponseDTO {
  const variants =
    item.variants && typeof item.variants === 'object' && !Array.isArray(item.variants)
      ? (item.variants as Record<string, unknown>)
      : null;

  return {
    id: item.id,
    orderId: item.orderId,
    productId: item.productId,
    quantity: item.quantity,
    unitPrice: item.unitPrice.toString(),
    totalPrice: item.totalPrice.toString(),
    observations: item.observations,
    variants,
    createdBy: item.createdBy,
    createdByName: item.createdByUser?.username || null,
    createdAt: item.createdAt,
    updatedBy: item.updatedBy,
    updatedByName: item.updatedByUser?.username || null,
    updatedAt: item.updatedAt,
  };
}
