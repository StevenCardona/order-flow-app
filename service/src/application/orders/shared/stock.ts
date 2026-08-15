import { AppError } from '@/infrastructure/errors';

/** Ensures grouped quantities per product do not exceed catalog stock. */
export function assertItemsWithinStock(
  lines: Array<{ productId: string; quantity: number }>,
  catalog: Map<string, { name: string; stock: number }>,
): void {
  const grouped = new Map<string, number>();

  for (const line of lines) {
    grouped.set(line.productId, (grouped.get(line.productId) ?? 0) + line.quantity);
  }

  for (const [productId, quantity] of grouped) {
    const product = catalog.get(productId);
    if (!product) continue;
    if (quantity > product.stock) {
      throw new AppError(
        `No hay stock suficiente de "${product.name}". Disponible: ${product.stock}.`,
      );
    }
  }
}
