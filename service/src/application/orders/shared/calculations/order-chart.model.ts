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
