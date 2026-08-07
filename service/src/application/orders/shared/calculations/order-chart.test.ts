import {
  calculateLineTotal,
  calculateOrderTotals,
  mapCollectionMoney,
} from './index';

describe('order calculations', () => {
  it('calculates totals with tax and discount percents', () => {
    const totals = calculateOrderTotals([{ quantity: 2, unitPrice: 100 }], 10, {
      taxPercent: 19,
      discountPercent: 10,
    });

    expect(totals.subtotal).toBe(200);
    expect(totals.discountAmount).toBe(20);
    expect(totals.taxAmount).toBe(34.2);
    expect(totals.totalPrice).toBe(224.2);
  });

  it('calculates line totals', () => {
    expect(calculateLineTotal(12.5, 3)).toBe(37.5);
  });

  it('maps collection money by status', () => {
    expect(mapCollectionMoney('delivered', '100.00')).toEqual({
      moneyToCollect: '0.00',
      moneyCollected: '100.00',
    });
    expect(mapCollectionMoney('pending', '100.00')).toEqual({
      moneyToCollect: '100.00',
      moneyCollected: '0.00',
    });
    expect(mapCollectionMoney('cancelled', '100.00')).toEqual({
      moneyToCollect: '0.00',
      moneyCollected: '0.00',
    });
  });
});
