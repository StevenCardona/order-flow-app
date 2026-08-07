import type { AuditUserRef } from '@/domain/shared/audit-user.ref';
import { decimalToString, decimalToStringOrNull } from '@/domain/shared/decimal';
import type { ProductWithInclude } from '@/persistence/repositories/products/types/include/product.include';

export interface ProductCategoryRef {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string | null;
  sku: string;
  stock: number;
  price: string;
  comparedPrice: string | null;
  weight: string | null;
  isFragile: boolean;
  isActive: boolean;
  imageUrl: string | null;
  createdBy: string;
  createdAt: Date;
  updatedBy: string | null;
  updatedAt: Date | null;
  category?: ProductCategoryRef | null;
  createdByUser?: AuditUserRef | null;
  updatedByUser?: AuditUserRef | null;
}

export function ProductToDomain(product: ProductWithInclude): Product {
  return {
    id: product.id,
    categoryId: product.categoryId,
    name: product.name,
    description: product.description,
    sku: product.sku,
    stock: product.stock,
    price: decimalToString(product.price),
    comparedPrice: decimalToStringOrNull(product.comparedPrice),
    weight: decimalToStringOrNull(product.weight),
    isFragile: product.isFragile,
    isActive: product.isActive,
    imageUrl: product.imageUrl,
    createdBy: product.createdBy,
    createdAt: product.createdAt,
    updatedBy: product.updatedBy,
    updatedAt: product.updatedAt,
    category: product.category ?? null,
    createdByUser: product.createdByUser ?? null,
    updatedByUser: product.updatedByUser ?? null,
  };
}

export interface ProductMostOrdered {
  product: Product;
  orderCount: number;
  unitsSold: number;
}

export function ProductMostOrderedToDomain(row: {
  product: ProductWithInclude;
  orderCount: number;
  unitsSold: number;
}): ProductMostOrdered {
  return {
    product: ProductToDomain(row.product),
    orderCount: row.orderCount,
    unitsSold: row.unitsSold,
  };
}
