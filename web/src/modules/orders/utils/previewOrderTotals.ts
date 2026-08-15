import type { Order, OrderStatus } from '../types/Orders';

/** Matches service env defaults ORDER_TAX_PERCENT / ORDER_DISCOUNT_PERCENT. */
export const ORDER_TAX_PERCENT = 19;
export const ORDER_DISCOUNT_PERCENT = 0;

export type OrderTotalsPreview = {
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
  moneyToCollect: number;
  moneyCollected: number;
};

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function collectionForStatus(status: OrderStatus, total: number): { moneyToCollect: number; moneyCollected: number } {
  if (status === 'cancelled') {
    return { moneyToCollect: 0, moneyCollected: 0 };
  }
  if (status === 'delivered') {
    return { moneyToCollect: 0, moneyCollected: total };
  }
  return { moneyToCollect: total, moneyCollected: 0 };
}

export function previewDraftOrderTotals(
  lines: Array<{ quantity: number; unitPrice: string }>,
  shippingPrice: number,
  status: OrderStatus = 'pending',
  rates: { taxPercent?: number; discountPercent?: number } = {},
): OrderTotalsPreview {
  const taxPercent = rates.taxPercent ?? ORDER_TAX_PERCENT;
  const discountPercent = rates.discountPercent ?? ORDER_DISCOUNT_PERCENT;

  const subtotal = roundMoney(
    lines.reduce((sum, line) => sum + line.quantity * Number(line.unitPrice), 0),
  );
  const discount = roundMoney(subtotal * (discountPercent / 100));
  const tax = roundMoney(roundMoney(subtotal - discount) * (taxPercent / 100));
  const total = roundMoney(subtotal - discount + tax + shippingPrice);
  const collection = collectionForStatus(status, total);

  return {
    subtotal,
    discount,
    tax,
    shipping: roundMoney(shippingPrice),
    total,
    ...collection,
  };
}

export function previewOrderTotals(
  order: Order,
  lines: Array<{ quantity: number; unitPrice: string }>,
  shippingPrice: number,
  status: OrderStatus,
): OrderTotalsPreview {
  const savedSubtotal = Number(order.subtotal);
  const savedDiscount = Number(order.discountAmount);
  const savedTax = Number(order.taxAmount);
  const discountRate = savedSubtotal > 0 ? savedDiscount / savedSubtotal : 0;
  const taxableSaved = savedSubtotal - savedDiscount;
  const taxRate = taxableSaved > 0 ? savedTax / taxableSaved : 0;

  return previewDraftOrderTotals(lines, shippingPrice, status, {
    taxPercent: taxRate * 100,
    discountPercent: discountRate * 100,
  });
}

export function savedOrderTotals(order: Order): OrderTotalsPreview {
  const total = Number(order.totalPrice);
  return {
    subtotal: Number(order.subtotal),
    discount: Number(order.discountAmount),
    tax: Number(order.taxAmount),
    shipping: Number(order.shippingMethodPrice ?? 0),
    total,
    moneyToCollect: Number(order.moneyToCollect),
    moneyCollected: Number(order.moneyCollected),
  };
}

export function amountsDiffer(a: number, b: number): boolean {
  return Math.abs(a - b) > 0.005;
}
