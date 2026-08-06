import type { OrderWithItemsInclude } from '@/persistence/repositories/orders/order/order.include';
import { toOrderItemResponse } from './order-item.mapper';
import type { OrderResponseDTO } from './order.response';

/**
 * Maps an order entity to OrderResponseDTO, including nested order items
 * via toOrderItemResponse. Converts Decimal money fields to string.
 */
export function toOrderResponse(order: OrderWithItemsInclude): OrderResponseDTO {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    idempotencyKey: order.idempotencyKey,
    clientId: order.clientId,
    shippingMethodId: order.shippingMethodId,
    shippingAddress: order.shippingAddress,
    shippingAddressDetails: order.shippingAddressDetails,
    paymentMethod: order.paymentMethod,
    status: order.status,
    subtotal: order.subtotal.toString(),
    discountAmount: order.discountAmount.toString(),
    taxAmount: order.taxAmount.toString(),
    totalPrice: order.totalPrice.toString(),
    notes: order.notes,
    createdBy: order.createdBy,
    createdByName: order.createdByUser?.username || null,
    createdAt: order.createdAt,
    updatedBy: order.updatedBy,
    updatedByName: order.updatedByUser?.username || null,
    updatedAt: order.updatedAt,
    items: order.items.map(toOrderItemResponse),
  };
}
