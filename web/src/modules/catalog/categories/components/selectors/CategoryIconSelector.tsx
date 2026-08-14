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
import {
  CATEGORY_ICONS,
  findCategoryIcon,
  type CategoryIconCatalogItem,
} from '../../constants/categoryIcons';

type CategoryIconSelectorProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldWithPlaceholderProps<TFieldValues, TName>;

export default function CategoryIconSelector<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  disabled,
  className,
  placeholder = 'Buscar icono…',
}: CategoryIconSelectorProps<TFieldValues, TName>) {
  return (
    <FormField
      control={control as Control<TFieldValues>}
      name={name}
      render={({ field }) => {
        const selected = findCategoryIcon(field.value) ?? null;

        return (
          <FormItem className={className}>
            <FormLabel>{label}</FormLabel>
            <Combobox
              items={CATEGORY_ICONS}
              value={selected}
              onValueChange={(item) => {
                field.onChange(item?.name ?? '');
              }}
              itemToStringLabel={(item) => item.label}
              isItemEqualToValue={(a, b) => a.name === b.name}
              disabled={disabled}
            >
              <FormControl>
                <ComboboxInput placeholder={placeholder} disabled={disabled} showClear />
              </FormControl>
              <ComboboxContent>
                <ComboboxEmpty>No se encontraron iconos.</ComboboxEmpty>
                <ComboboxList>
                  {(item: CategoryIconCatalogItem) => {
                    const Icon = item.icon;
                    return (
                      <ComboboxItem key={item.name} value={item}>
                        <Icon className="size-4 shrink-0" />
                        <span className="truncate font-medium">{item.label}</span>
                      </ComboboxItem>
                    );
                  }}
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
