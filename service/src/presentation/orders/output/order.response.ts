import type { OrderStatus, PaymentMethod } from '@/domain/orders/order.constants';
import type { OrderCapabilities } from '@/domain/orders/order.transitions';
import type { OrderItemResponseDTO } from './order-item/order-item.response';

/** Shared order header fields returned by list and detail endpoints. */
export interface OrderBaseResponseDTO {
  id: string;
  orderNumber: string;
  idempotencyKey: string;
  clientId: string;
  clientName: string | null;
  shippingMethodId: string | null;
  shippingMethodName: string | null;
  shippingAddress: string;
  shippingAddressDetails: string | null;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  subtotal: string;
  discountAmount: string;
  taxAmount: string;
  totalPrice: string;
  moneyToCollect: string;
  moneyCollected: string;
  notes: string | null;
  createdBy: string;
  createdByName: string | null;
  createdAt: Date;
  updatedBy: string | null;
  updatedByName: string | null;
  updatedAt: Date | null;
}

/** Lightweight list / paginated order response (no line items). */
export interface OrderListResponseDTO extends OrderBaseResponseDTO {
  itemsCount: number;
}

/** Full order API response DTO, including nested line items. */
export interface OrderResponseDTO extends OrderBaseResponseDTO {
  clientEmail: string | null;
  clientCellphone: string | null;
  clientDocument: string | null;
  clientCity: string | null;
  clientGender: string | null;
  shippingMethodPrice: string | null;
  items: OrderItemResponseDTO[];
  capabilities: OrderCapabilities;
}
