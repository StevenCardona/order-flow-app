import type { OrderStatus } from '@/persistence/types/constants/order-status';
import type { PaymentMethod } from '@/persistence/types/constants/payment-method';
import type { OrderItemResponseDTO } from './order-item.response';

/** Order API response DTO, including nested line items. */
export interface OrderResponseDTO {
  id: string;
  orderNumber: string;
  idempotencyKey: string;
  clientId: string;
  shippingMethodId: string | null;
  shippingAddress: string;
  shippingAddressDetails: string | null;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  subtotal: string;
  discountAmount: string;
  taxAmount: string;
  totalPrice: string;
  notes: string | null;
  createdBy: string;
  createdByName: string | null;
  createdAt: Date;
  updatedBy: string | null;
  updatedByName: string | null;
  updatedAt: Date | null;
  items: OrderItemResponseDTO[];
}
