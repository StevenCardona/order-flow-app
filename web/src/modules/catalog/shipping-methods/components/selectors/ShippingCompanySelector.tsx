import type { UseFormSetValue } from 'react-hook-form';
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
import { SHIPPING_COMPANIES, type ShippingCompanyCatalogItem } from '../../constants/shippingCompanies';
import { formatCop } from '../../utils/formatCop';
import ShippingCompanyMark from '../ShippingCompanyMark';

type ShippingCompanySelectorProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldWithPlaceholderProps<TFieldValues, TName> & {
  onCompanyChange?: (company: ShippingCompanyCatalogItem | null) => void;
};

export default function ShippingCompanySelector<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  disabled,
  className,
  placeholder = 'Buscar compañía…',
  onCompanyChange,
}: ShippingCompanySelectorProps<TFieldValues, TName>) {
  return (
    <FormField
      control={control as Control<TFieldValues>}
      name={name}
      render={({ field }) => {
        const selected = SHIPPING_COMPANIES.find((company) => company.name === field.value) ?? null;

        return (
          <FormItem className={className}>
            <FormLabel>{label}</FormLabel>
            <Combobox
              items={SHIPPING_COMPANIES}
              value={selected}
              onValueChange={(company) => {
                field.onChange(company?.name ?? '');
                onCompanyChange?.(company ?? null);
              }}
              itemToStringLabel={(company) => company.name}
              isItemEqualToValue={(a, b) => a.id === b.id}
              disabled={disabled}
            >
              <FormControl>
                <ComboboxInput placeholder={placeholder} disabled={disabled} />
              </FormControl>
              <ComboboxContent>
                <ComboboxEmpty>No se encontraron compañías.</ComboboxEmpty>
                <ComboboxList>
                  {(company: ShippingCompanyCatalogItem) => (
                    <ComboboxItem key={company.id} value={company}>
                      <ShippingCompanyMark company={company} companyName={company.name} size="sm" />
                      <div className="grid min-w-0 leading-tight">
                        <span className="truncate font-medium">{company.name}</span>
                        <span className="truncate text-xs text-muted-foreground">
                          {company.method.estimatedTime} · {formatCop(company.method.price)}
                        </span>
                      </div>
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

export function applyShippingCompanyPreset<TFieldValues extends FieldValues>(
  setValue: UseFormSetValue<TFieldValues>,
  company: ShippingCompanyCatalogItem | null,
) {
  if (!company) return;

  setValue('name' as FieldPath<TFieldValues>, company.method.name as TFieldValues[FieldPath<TFieldValues>]);
  setValue(
    'description' as FieldPath<TFieldValues>,
    company.method.description as TFieldValues[FieldPath<TFieldValues>],
  );
  setValue(
    'estimatedTime' as FieldPath<TFieldValues>,
    company.method.estimatedTime as TFieldValues[FieldPath<TFieldValues>],
  );
  setValue('price' as FieldPath<TFieldValues>, company.method.price as TFieldValues[FieldPath<TFieldValues>]);
  setValue('notes' as FieldPath<TFieldValues>, company.method.notes as TFieldValues[FieldPath<TFieldValues>]);
}
