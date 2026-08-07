import type { AuditUserRef } from '@/domain/shared/audit-user.ref';
import { decimalToString } from '@/domain/shared/decimal';
import type { ShippingMethodWithInclude } from '@/persistence/repositories/shipping-methods/types/include/shipping-method.include';

export interface ShippingMethod {
  id: string;
  name: string;
  description: string | null;
  estimatedTime: string | null;
  price: string;
  shippingCompany: string | null;
  notes: string | null;
  isActive: boolean;
  createdBy: string;
  createdAt: Date;
  updatedBy: string | null;
  updatedAt: Date | null;
  createdByUser?: AuditUserRef | null;
  updatedByUser?: AuditUserRef | null;
}

export function ShippingMethodToDomain(method: ShippingMethodWithInclude): ShippingMethod {
  return {
    id: method.id,
    name: method.name,
    description: method.description,
    estimatedTime: method.estimatedTime,
    price: decimalToString(method.price),
    shippingCompany: method.shippingCompany,
    notes: method.notes,
    isActive: method.isActive,
    createdBy: method.createdBy,
    createdAt: method.createdAt,
    updatedBy: method.updatedBy,
    updatedAt: method.updatedAt,
    createdByUser: method.createdByUser ?? null,
    updatedByUser: method.updatedByUser ?? null,
  };
}
