import type { OrderStatus, PaymentMethod } from '@/domain/orders/order.constants';
import { OrderItem, OrderItemToDomain } from '@/domain/orders/order-item.entity';
import type { AuditUserRef } from '@/domain/shared/audit-user.ref';
import { decimalToString } from '@/domain/shared/decimal';
import type {
  OrderListInclude,
  OrderWithItemsInclude,
} from '@/persistence/repositories/orders/types/include/order.include';

export interface OrderClientRef {
  id: string;
  fullName: string;
  email?: string | null;
  cellphone?: string | null;
  document?: string | null;
  city?: string | null;
  gender?: string | null;
}

export interface OrderShippingMethodRef {
  id: string;
  name: string;
  price: string;
}

export interface Order {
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
  createdAt: Date;
  updatedBy: string | null;
  updatedAt: Date | null;
  client?: OrderClientRef | null;
  shippingMethod?: OrderShippingMethodRef | null;
  items?: OrderItem[];
  itemsCount?: number;
  createdByUser?: AuditUserRef | null;
  updatedByUser?: AuditUserRef | null;
}

export function OrderToDomain(order: OrderWithItemsInclude | OrderListInclude): Order {
  const base: Order = {
    id: order.id,
    orderNumber: order.orderNumber,
    idempotencyKey: order.idempotencyKey,
    clientId: order.clientId,
    shippingMethodId: order.shippingMethodId,
    shippingAddress: order.shippingAddress,
    shippingAddressDetails: order.shippingAddressDetails,
    paymentMethod: order.paymentMethod as PaymentMethod,
    status: order.status as OrderStatus,
    subtotal: decimalToString(order.subtotal),
    discountAmount: decimalToString(order.discountAmount),
    taxAmount: decimalToString(order.taxAmount),
    totalPrice: decimalToString(order.totalPrice),
    notes: order.notes,
    createdBy: order.createdBy,
    createdAt: order.createdAt,
    updatedBy: order.updatedBy,
    updatedAt: order.updatedAt,
    client: order.client
      ? {
          id: order.client.id,
          fullName: order.client.fullName,
          email: 'email' in order.client ? order.client.email : null,
          cellphone: 'cellphone' in order.client ? order.client.cellphone : null,
          document: 'document' in order.client ? order.client.document : null,
          city: 'city' in order.client ? order.client.city : null,
          gender: 'gender' in order.client ? order.client.gender : null,
        }
      : null,
    shippingMethod: order.shippingMethod
      ? {
          id: order.shippingMethod.id,
          name: order.shippingMethod.name,
          price: decimalToString(order.shippingMethod.price),
        }
      : null,
    createdByUser: order.createdByUser ?? null,
    updatedByUser: order.updatedByUser ?? null,
  };

  if ('items' in order && Array.isArray(order.items)) {
    base.items = order.items.map(OrderItemToDomain);
  }

  if ('_count' in order && order._count) {
    base.itemsCount = order._count.items;
  }

  return base;
}
