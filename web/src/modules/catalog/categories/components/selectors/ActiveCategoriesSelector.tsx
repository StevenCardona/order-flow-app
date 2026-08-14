import type { LucideIcon } from 'lucide-react';
import { Tag } from 'lucide-react';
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
import { useCategories } from '../../hooks/useCategories';
import CategoryMark from '../CategoryMark';

export type CategoryOption = {
  id: string;
  name: string;
  icon?: string | null;
  color?: string | null;
};

type ActiveCategoriesSelectorProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldWithPlaceholderProps<TFieldValues, TName> & {
  icon?: LucideIcon;
  fallbackCategory?: CategoryOption;
};

export default function ActiveCategoriesSelector<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  disabled,
  className,
  placeholder = 'Buscar categoría…',
  icon: Icon = Tag,
  fallbackCategory,
}: ActiveCategoriesSelectorProps<TFieldValues, TName>) {
  const { data: categories = [], isLoading, isError } = useCategories(true);

  const options = useMemo<CategoryOption[]>(() => {
    const mapped = categories.map((category) => ({
      id: category.id,
      name: category.name,
      icon: category.icon,
      color: category.color,
    }));

    if (fallbackCategory && !mapped.some((category) => category.id === fallbackCategory.id)) {
      return [fallbackCategory, ...mapped];
    }

    return mapped;
  }, [categories, fallbackCategory]);

  return (
    <FormField
      control={control as Control<TFieldValues>}
      name={name}
      render={({ field }) => {
        const selected = options.find((category) => category.id === field.value) ?? null;

        return (
          <FormItem className={className}>
            <FormLabel>{label}</FormLabel>
            <Combobox
              items={options}
              value={selected}
              onValueChange={(category) => field.onChange(category?.id ?? '')}
              itemToStringLabel={(category) => category.name}
              isItemEqualToValue={(a, b) => a.id === b.id}
              disabled={disabled || isLoading}
            >
              <FormControl>
                <ComboboxInput
                  placeholder={isLoading ? 'Cargando categorías…' : placeholder}
                  disabled={disabled || isLoading}
                >
                  <InputGroupAddon>
                    {selected ? (
                      <CategoryMark icon={selected.icon} color={selected.color} size="sm" className="size-5" />
                    ) : (
                      <Icon />
                    )}
                  </InputGroupAddon>
                </ComboboxInput>
              </FormControl>
              <ComboboxContent>
                <ComboboxEmpty>
                  {isError ? 'No se pudieron cargar las categorías.' : 'No se encontraron categorías.'}
                </ComboboxEmpty>
                <ComboboxList>
                  {(category: CategoryOption) => (
                    <ComboboxItem key={category.id} value={category}>
                      <span className="flex min-w-0 items-center gap-2">
                        <CategoryMark icon={category.icon} color={category.color} size="sm" />
                        <span className="truncate">{category.name}</span>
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
