export const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const PAYMENT_METHODS = ['cash', 'bank_transfer', 'card', 'other'] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export interface OrderCapabilities {
  canUpdate: boolean;
  canCancel: boolean;
  canEditItems: boolean;
  canEditShipping: boolean;
  canEditClient: boolean;
  canEditPayment: boolean;
  canEditNotes: boolean;
  allowedNextStatuses: OrderStatus[];
}

export const EMPTY_ORDER_CAPABILITIES: OrderCapabilities = {
  canUpdate: false,
  canCancel: false,
  canEditItems: false,
  canEditShipping: false,
  canEditClient: false,
  canEditPayment: false,
  canEditNotes: false,
  allowedNextStatuses: [],
};

export interface OrderItemProduct {
  id: string;
  name: string;
  sku: string;
  imageUrl: string | null;
  price: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  unitPrice: string;
  totalPrice: string;
  observations: string | null;
  variants: Record<string, unknown> | null;
  product: OrderItemProduct;
  createdBy: string;
  createdByName: string | null;
  createdAt: Date;
  updatedBy: string | null;
  updatedByName: string | null;
  updatedAt: Date | null;
}

export interface OrderListItem {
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
  itemsCount: number;
}

export interface Order extends Omit<OrderListItem, 'itemsCount'> {
  clientEmail: string | null;
  clientCellphone: string | null;
  clientDocument: string | null;
  clientCity: string | null;
  clientGender: string | null;
  shippingMethodPrice: string | null;
  items: OrderItem[];
  capabilities: OrderCapabilities;
}

export interface OrderDraftItem {
  key: string;
  id?: string;
  productId: string;
  name: string;
  sku: string;
  quantity: number;
  unitPrice: string;
  imageUrl: string | null;
  variants: Record<string, unknown> | null;
  observations: string | null;
}

export interface CreateOrderItemInput {
  productId: string;
  quantity: number;
  observations?: string | null;
  variants?: Record<string, unknown> | null;
}

export interface CreateOrderDTO {
  idempotencyKey: string;
  clientId: string;
  shippingMethodId?: string | null;
  shippingAddress: string;
  shippingAddressDetails?: string | null;
  paymentMethod: PaymentMethod;
  notes?: string | null;
  items: CreateOrderItemInput[];
}

export interface UpdateOrderItemInput {
  id?: string;
  productId: string;
  quantity: number;
  observations?: string | null;
  variants?: Record<string, unknown> | null;
}

export interface UpdateOrderDTO {
  clientId?: string;
  shippingMethodId?: string | null;
  shippingAddress?: string;
  shippingAddressDetails?: string | null;
  paymentMethod?: PaymentMethod;
  status?: OrderStatus;
  notes?: string | null;
  items?: UpdateOrderItemInput[];
}

export interface CancelOrderDTO {
  reason: string;
}
