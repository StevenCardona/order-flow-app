import { useMemo, useState } from 'react';

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox';
import type { Product } from '@/modules/catalog/products/types/Products';

type OrderProductComboboxProps = {
  products: Product[];
  isLoading?: boolean;
  isError?: boolean;
  onPick: (product: Product) => void;
};

export default function OrderProductCombobox({
  products,
  isLoading,
  isError,
  onPick,
}: OrderProductComboboxProps) {
  const [selected, setSelected] = useState<Product | null>(null);

  const options = useMemo(
    () => products.filter((product) => product.stock > 0),
    [products],
  );

  return (
    <Combobox
      items={options}
      value={selected}
      onValueChange={(product) => {
        setSelected(null);
        if (product) onPick(product);
      }}
      itemToStringLabel={(product) => product.name}
      isItemEqualToValue={(a, b) => a.id === b.id}
      disabled={isLoading}
    >
      <ComboboxInput
        placeholder={isLoading ? 'Cargando productos…' : 'Buscar producto…'}
        disabled={isLoading}
        className="min-w-56 h-9"
      />
      <ComboboxContent className="w-[min(36rem,var(--available-width))] min-w-[22rem]">
        <ComboboxEmpty>
          {isError ? 'No se pudieron cargar los productos.' : 'No se encontraron productos.'}
        </ComboboxEmpty>
        <ComboboxList>
          {(product: Product) => (
            <ComboboxItem key={product.id} value={product} className="items-start py-1.5 pr-10">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt=""
                  className="size-10 shrink-0 rounded-md object-cover"
                />
              ) : (
                <div className="bg-muted size-10 shrink-0 rounded-md" />
              )}
              <span className="grid min-w-0 flex-1 leading-tight">
                <span className="truncate font-medium">{product.name}</span>
                <span className="text-muted-foreground line-clamp-2 text-xs">
                  {product.description || product.sku}
                </span>
              </span>
              <span className="text-muted-foreground shrink-0 text-xs tabular-nums">
                {product.stock} und.
              </span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
