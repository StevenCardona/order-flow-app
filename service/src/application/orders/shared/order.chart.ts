import {
  ORDER_DISCOUNT_PERCENT,
  ORDER_TAX_PERCENT,
} from '@/infrastructure/config/env.config';
import { OrderStatus } from '@/persistence/types/constants/order-status';

/** Line input used to compute order money totals. */
export type OrderChartLine = {
  quantity: number;
  unitPrice: number;
};

/** Computed order amounts ready to persist (Decimal-friendly numbers). */
export type OrderChartTotals = {
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  totalPrice: number;
};

/** Collected vs pending money mapped from order status + total. */
export type OrderCollectionMoney = {
  moneyToCollect: string;
  moneyCollected: string;
};

/**
 * Rounds a money amount to 2 decimal places.
 */
export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Computes subtotal, discount, tax, and grand total for an order.
 *
 * Formula:
 * - subtotal = sum(quantity * unitPrice)
 * - discountAmount = subtotal * (ORDER_DISCOUNT_PERCENT / 100)
 * - taxAmount = (subtotal - discountAmount) * (ORDER_TAX_PERCENT / 100)
 * - totalPrice = subtotal - discountAmount + taxAmount + shippingPrice
 *
 * @param lines - Priced order lines (unit prices already snapshotted).
 * @param shippingPrice - Shipping method price to add (0 when none).
 * @param rates - Optional override of store-wide tax/discount percents (tests).
 */
export function calculateOrderTotals(
  lines: OrderChartLine[],
  shippingPrice = 0,
  rates: { taxPercent?: number; discountPercent?: number } = {},
): OrderChartTotals {
  const taxPercent = rates.taxPercent ?? ORDER_TAX_PERCENT;
  const discountPercent = rates.discountPercent ?? ORDER_DISCOUNT_PERCENT;

  const subtotal = roundMoney(
    lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0),
  );
  const discountAmount = roundMoney(subtotal * (discountPercent / 100));
  const taxable = roundMoney(subtotal - discountAmount);
  const taxAmount = roundMoney(taxable * (taxPercent / 100));
  const totalPrice = roundMoney(taxable + taxAmount + shippingPrice);

  return { subtotal, discountAmount, taxAmount, totalPrice };
}

/**
 * Line total = unitPrice * quantity, rounded to 2 decimals.
 */
export function calculateLineTotal(unitPrice: number, quantity: number): number {
  return roundMoney(unitPrice * quantity);
}

/**
 * Maps payment collection fields from order status and total.
 *
 * - delivered → collected = total, toCollect = 0
 * - cancelled → both 0
 * - otherwise → toCollect = total, collected = 0
 */
export function mapCollectionMoney(
  status: OrderStatus,
  totalPrice: string | number,
): OrderCollectionMoney {
  const total =
    typeof totalPrice === 'number' ? roundMoney(totalPrice).toFixed(2) : totalPrice;

  if (status === OrderStatus.CANCELLED) {
    return { moneyToCollect: '0.00', moneyCollected: '0.00' };
  }

  if (status === OrderStatus.DELIVERED) {
    return { moneyToCollect: '0.00', moneyCollected: total };
  }

  return { moneyToCollect: total, moneyCollected: '0.00' };
}
