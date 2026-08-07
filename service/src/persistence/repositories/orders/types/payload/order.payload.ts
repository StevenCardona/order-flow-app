import type { OrderStatus, PaymentMethod } from '@/domain/orders/order.constants';

/** Money totals ready for the repository write (structurally matches application chart totals). */
export type OrderTotalsPayload = {
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  totalPrice: number;
};

/** Priced line ready to create with an order. */
export interface CreateOrderItemPayload {
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  observations?: string | null;
  variants?: Record<string, unknown> | null;
  createdBy: string;
}

/** Repository create contract after use-case pricing and order-number generation. */
export interface CreateOrderPayload {
  orderNumber: string;
  idempotencyKey: string;
  clientId: string;
  shippingMethodId?: string | null;
  shippingAddress: string;
  shippingAddressDetails?: string | null;
  paymentMethod: PaymentMethod;
  status?: OrderStatus;
  notes?: string | null;
  createdBy: string;
  totals: OrderTotalsPayload;
  items: CreateOrderItemPayload[];
}

/** Resolved line ready to create during an order update upsert. */
export interface UpdateOrderItemCreatePayload {
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  observations?: string | null;
  variants?: Record<string, unknown> | null;
  createdBy: string;
}

/** Resolved line ready to update during an order update upsert. */
export interface UpdateOrderItemUpdatePayload {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  observations?: string | null;
  variants?: Record<string, unknown> | null;
  updatedBy: string | null;
}

/** Repository update contract after use-case pricing and validation. */
export interface UpdateOrderPayload {
  clientId?: string;
  shippingMethodId?: string | null;
  shippingAddress?: string;
  shippingAddressDetails?: string | null;
  paymentMethod?: PaymentMethod;
  status?: OrderStatus;
  notes?: string | null;
  updatedBy: string | null;
  totals?: OrderTotalsPayload;
  /** When set, replaces item set via upsert + delete-missing. */
  items?: {
    create: UpdateOrderItemCreatePayload[];
    update: UpdateOrderItemUpdatePayload[];
    deleteIds: string[];
  };
}

/** Repository cancel contract after use-case maps API `reason` → persist `notes`. */
export interface CancelOrderPayload {
  notes: string;
  updatedBy: string | null;
}
