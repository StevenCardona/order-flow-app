import type {
  OrderListInclude,
  OrderWithItemsInclude,
} from '@/persistence/repositories/orders/order/order.include';
import { toOrderItemResponse } from '../order-item/order-item.mapper';
import type { OrderListResponseDTO, OrderResponseDTO } from './order.response';
import { mapCollectionMoney } from '../order.chart';

function toOrderBaseFields(order: OrderWithItemsInclude | OrderListInclude) {
  const totalPrice = order.totalPrice.toString();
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
    subtotal: order.subtotal.toString(),
    discountAmount: order.discountAmount.toString(),
    taxAmount: order.taxAmount.toString(),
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
 * Maps an order entity to OrderResponseDTO, including nested order items
 * via toOrderItemResponse. Converts Decimal money fields to string.
 */
export function toOrderResponse(order: OrderWithItemsInclude): OrderResponseDTO {
  return {
    ...toOrderBaseFields(order),
    items: order.items.map(toOrderItemResponse),
  };
}

/**
 * Maps a list/paginated order row (with `_count.items`) to OrderListResponseDTO.
 */
export function toOrderListResponse(order: OrderListInclude): OrderListResponseDTO {
  return {
    ...toOrderBaseFields(order),
    itemsCount: order._count.items,
  };
}
