import type { OrderChartTotals } from '@/application/orders/shared/order.chart';
import type { OrderStatus } from '@/persistence/types/constants/order-status';
import type { PaymentMethod } from '@/persistence/types/constants/payment-method';

/** Line item for order update upsert (id present = update, absent = create). */
export interface UpdateOrderItemInput {
  id?: string;
  productId: string;
  quantity: number;
  observations?: string | null;
  variants?: Record<string, unknown> | null;
}

/** HTTP / use-case input for updating an order. */
export interface UpdateOrderDTO {
  clientId?: string;
  shippingMethodId?: string | null;
  shippingAddress?: string;
  shippingAddressDetails?: string | null;
  paymentMethod?: PaymentMethod;
  status?: OrderStatus;
  notes?: string | null;
  items?: UpdateOrderItemInput[];
  updatedBy: string | null;
}

/** Resolved line ready to create during update. */
export interface UpdateOrderItemCreatePersist {
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  observations?: string | null;
  variants?: Record<string, unknown> | null;
  createdBy: string;
}

/** Resolved line ready to update during upsert. */
export interface UpdateOrderItemUpdatePersist {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  observations?: string | null;
  variants?: Record<string, unknown> | null;
  updatedBy: string | null;
}

/** Repository update payload after use-case pricing/validation. */
export interface UpdateOrderPersistDTO {
  clientId?: string;
  shippingMethodId?: string | null;
  shippingAddress?: string;
  shippingAddressDetails?: string | null;
  paymentMethod?: PaymentMethod;
  status?: OrderStatus;
  notes?: string | null;
  updatedBy: string | null;
  totals?: OrderChartTotals;
  /** When set, replaces item set via upsert + delete-missing. */
  items?: {
    create: UpdateOrderItemCreatePersist[];
    update: UpdateOrderItemUpdatePersist[];
    deleteIds: string[];
  };
}
