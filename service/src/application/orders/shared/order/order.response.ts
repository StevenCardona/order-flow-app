import type { OrderStatus } from '@/persistence/types/constants/order-status';
import type { PaymentMethod } from '@/persistence/types/constants/payment-method';
import type { OrderItemResponseDTO } from '../order-item/order-item.response';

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
  items: OrderItemResponseDTO[];
}
