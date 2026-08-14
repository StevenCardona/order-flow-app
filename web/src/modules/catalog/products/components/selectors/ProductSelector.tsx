import type { LucideIcon } from 'lucide-react';
import { Box } from 'lucide-react';
import { useMemo } from 'react';
import type { Control, FieldPath, FieldValues } from 'react-hook-form';

import type { FieldWithPlaceholderProps } from '@/components/fields/types';
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox';
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { InputGroupAddon } from '@/components/ui/input-group';
import { useProducts } from '../../hooks/useProducts';

export type ProductOption = {
  id: string;
  name: string;
  sku: string;
};

type ProductSelectorProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldWithPlaceholderProps<TFieldValues, TName> & {
  icon?: LucideIcon;
  fallbackProduct?: ProductOption;
};

export default function ProductSelector<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  disabled,
  className,
  placeholder = 'Buscar producto…',
  icon: Icon = Box,
  fallbackProduct,
}: ProductSelectorProps<TFieldValues, TName>) {
  const { data: products = [], isLoading, isError } = useProducts(true);

  const options = useMemo<ProductOption[]>(() => {
    const mapped = products.map((product) => ({
      id: product.id,
      name: product.name,
      sku: product.sku,
    }));

    if (fallbackProduct && !mapped.some((product) => product.id === fallbackProduct.id)) {
      return [fallbackProduct, ...mapped];
    }

    return mapped;
  }, [fallbackProduct, products]);

  return (
    <FormField
      control={control as Control<TFieldValues>}
      name={name}
      render={({ field }) => {
        const selected = options.find((product) => product.id === field.value) ?? null;

        return (
          <FormItem className={className}>
            <FormLabel>{label}</FormLabel>
            <Combobox
              items={options}
              value={selected}
              onValueChange={(product) => field.onChange(product?.id ?? '')}
              itemToStringLabel={(product) => product.name}
              isItemEqualToValue={(a, b) => a.id === b.id}
              disabled={disabled || isLoading}
            >
              <FormControl>
                <ComboboxInput
                  placeholder={isLoading ? 'Cargando productos…' : placeholder}
                  disabled={disabled || isLoading}
                >
                  <InputGroupAddon>
                    <Icon />
                  </InputGroupAddon>
                </ComboboxInput>
              </FormControl>
              <ComboboxContent>
                <ComboboxEmpty>
                  {isError ? 'No se pudieron cargar los productos.' : 'No se encontraron productos.'}
                </ComboboxEmpty>
                <ComboboxList>
                  {(product: ProductOption) => (
                    <ComboboxItem key={product.id} value={product}>
                      <span className="grid min-w-0 leading-tight">
                        <span className="truncate">{product.name}</span>
                        <span className="truncate text-xs text-muted-foreground">{product.sku}</span>
                      </span>
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
            {description ? <FormDescription>{description}</FormDescription> : null}
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
