import { toast } from 'sonner';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Product } from '@/modules/catalog/products/types/Products';
import type { OrderDraftItem } from '../../types/Orders';
import { formatCop } from '../../utils/formatCop';
import OrderProductCombobox from '../selectors/OrderProductCombobox';
import { Trash2 } from 'lucide-react';

function variantLabels(variants: Record<string, unknown> | null): string[] {
  if (!variants) return [];
  return Object.values(variants).filter((value): value is string => typeof value === 'string' && value.length > 0);
}

type OrderItemsEditorProps = {
  items: OrderDraftItem[];
  products: Product[];
  productsLoading?: boolean;
  productsError?: boolean;
  canEdit: boolean;
  allowEmpty: boolean;
  remainingStock: (productId: string, exceptKey?: string) => number;
  onAdd: (product: Product) => void;
  onQuantityChange: (key: string, quantity: number) => void;
  onRemove: (key: string) => void;
};

export default function OrderItemsEditor({
  items,
  products,
  productsLoading,
  productsError,
  canEdit,
  allowEmpty,
  remainingStock,
  onAdd,
  onQuantityChange,
  onRemove,
}: OrderItemsEditorProps) {
  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Productos</h3>
        {canEdit ? (
          <OrderProductCombobox
            products={products}
            isLoading={productsLoading}
            isError={productsError}
            onPick={onAdd}
          />
        ) : null}
      </div>
      {items.length === 0 ? (
        <p className="text-muted-foreground rounded-md border border-dashed px-3 py-4 text-sm">
          Agrega al menos un producto.
        </p>
      ) : (
        <ul className="max-h-[22rem] space-y-1.5 overflow-y-auto pr-1">
          {items.map((item) => {
            const maxQty = remainingStock(item.productId, item.key);
            return (
              <li key={item.key} className="flex items-center gap-2 rounded-md border px-2 py-1.5">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt="" className="size-9 shrink-0 rounded-md object-cover" />
                ) : (
                  <div className="bg-muted size-9 shrink-0 rounded-md" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.name}</p>
                  <p className="text-muted-foreground truncate text-xs">{item.sku}</p>
                  <div className="flex flex-wrap gap-1">
                    {variantLabels(item.variants).map((label) => (
                      <Badge key={label} variant="secondary" className="h-5 px-1.5 text-[10px]">
                        {label}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  {canEdit ? (
                    <Input
                      type="number"
                      min={1}
                      max={Math.max(1, item.quantity + maxQty)}
                      className="h-7 w-14"
                      value={item.quantity}
                      onChange={(event) => {
                        const cap = item.quantity + maxQty;
                        const next = Number(event.target.value) || 1;
                        const quantity = Math.min(cap, Math.max(1, next));
                        if (next > cap) {
                          toast.error('No hay stock suficiente para esa cantidad.');
                        }
                        onQuantityChange(item.key, quantity);
                      }}
                    />
                  ) : (
                    <span>{item.quantity}</span>
                  )}
                  <span className="text-muted-foreground whitespace-nowrap">x {formatCop(item.unitPrice)}</span>
                  <p className="w-20 text-right text-sm font-medium">
                    {formatCop(Number(item.unitPrice) * item.quantity)}
                  </p>
                  {canEdit ? (
                    <Button
                      type="button"
                      size="icon-xs"
                      variant="ghost"
                      aria-label="Quitar producto"
                      disabled={!allowEmpty && items.length <= 1}
                      onClick={() => onRemove(item.key)}
                    >
                      <Trash2 />
                    </Button>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
