import type { AuditUserRef } from '@/domain/shared/audit-user.ref';
import { decimalToString } from '@/domain/shared/decimal';
import type { OrderItemWithAudit } from '@/persistence/repositories/orders/types/include/order.include';

export interface OrderItemProductRef {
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
  createdBy: string;
  createdAt: Date;
  updatedBy: string | null;
  updatedAt: Date | null;
  product?: OrderItemProductRef | null;
  createdByUser?: AuditUserRef | null;
  updatedByUser?: AuditUserRef | null;
}

function jsonToRecord(value: unknown): Record<string, unknown> | null {
  if (value == null) return null;
  if (typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return null;
}

export function OrderItemToDomain(item: OrderItemWithAudit): OrderItem {
  return {
    id: item.id,
    orderId: item.orderId,
    productId: item.productId,
    quantity: item.quantity,
    unitPrice: decimalToString(item.unitPrice),
    totalPrice: decimalToString(item.totalPrice),
    observations: item.observations,
    variants: jsonToRecord(item.variants),
    createdBy: item.createdBy,
    createdAt: item.createdAt,
    updatedBy: item.updatedBy,
    updatedAt: item.updatedAt,
    product: item.product
      ? {
          id: item.product.id,
          name: item.product.name,
          sku: item.product.sku,
          imageUrl: item.product.imageUrl,
          price: decimalToString(item.product.price),
        }
      : null,
    createdByUser: item.createdByUser ?? null,
    updatedByUser: item.updatedByUser ?? null,
  };
}
