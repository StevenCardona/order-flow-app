export type ProductDiscount = {
  amount: number;
  percent: number;
};

export function getProductDiscount(
  price: string | number | null | undefined,
  comparedPrice: string | number | null | undefined,
): ProductDiscount | null {
  const current = typeof price === 'number' ? price : Number(price);
  const compared = typeof comparedPrice === 'number' ? comparedPrice : Number(comparedPrice);

  if (!Number.isFinite(current) || !Number.isFinite(compared) || compared <= current) {
    return null;
  }

  const amount = compared - current;
  const percent = (amount / compared) * 100;

  return { amount, percent };
}
