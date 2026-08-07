import { mapCollectionMoney } from '@/application/orders/shared/calculations';
import type { Order } from '@/domain/orders/order.entity';
import { toOrderItemResponse } from './order-item/order-item.mapper';
import type { OrderListResponseDTO, OrderResponseDTO } from './order.response';

function toOrderBaseFields(order: Order) {
  const totalPrice = order.totalPrice;
  const collection = mapCollectionMoney(order.status, totalPrice);

  return {
    id: order.id,
    orderNumber: order.orderNumber,
    idempotencyKey: order.idempotencyKey,
    clientId: order.clientId,
    clientName: order.client?.fullName ?? null,
    shippingMethodId: order.shippingMethodId,
    shippingMethodName: order.shippingMethod?.name ?? null,
    shippingAddress: order.shippingAddress,
    shippingAddressDetails: order.shippingAddressDetails,
    paymentMethod: order.paymentMethod,
    status: order.status,
    subtotal: order.subtotal,
    discountAmount: order.discountAmount,
    taxAmount: order.taxAmount,
    totalPrice,
    moneyToCollect: collection.moneyToCollect,
    moneyCollected: collection.moneyCollected,
    notes: order.notes,
    createdBy: order.createdBy,
    createdByName: order.createdByUser?.username || null,
    createdAt: order.createdAt,
    updatedBy: order.updatedBy,
    updatedByName: order.updatedByUser?.username || null,
    updatedAt: order.updatedAt,
  };
}

/**
 * Maps a domain order to OrderResponseDTO, including nested order items.
 */
export function toOrderResponse(order: Order): OrderResponseDTO {
  return {
    ...toOrderBaseFields(order),
    items: (order.items ?? []).map(toOrderItemResponse),
  };
}

/**
 * Maps a list/paginated domain order to OrderListResponseDTO.
 */
export function toOrderListResponse(order: Order): OrderListResponseDTO {
  return {
    ...toOrderBaseFields(order),
    itemsCount: order.itemsCount ?? order.items?.length ?? 0,
  };
}
