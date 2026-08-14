import type { LucideIcon } from 'lucide-react';
import { Shield } from 'lucide-react';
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
import { useRoles } from '../../hooks/useRoles';

export type RoleOption = {
  id: string;
  name: string;
};

type ActiveRolesSelectorProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldWithPlaceholderProps<TFieldValues, TName> & {
  icon?: LucideIcon;
  fallbackRole?: RoleOption;
};

export default function ActiveRolesSelector<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  disabled,
  className,
  placeholder = 'Buscar rol…',
  icon: Icon = Shield,
  fallbackRole,
}: ActiveRolesSelectorProps<TFieldValues, TName>) {
  const { data: roles = [], isLoading, isError } = useRoles(true);

  const options = useMemo<RoleOption[]>(() => {
    const mapped = roles.map((role) => ({ id: role.id, name: role.name }));

    if (fallbackRole && !mapped.some((role) => role.id === fallbackRole.id)) {
      return [fallbackRole, ...mapped];
    }

    return mapped;
  }, [fallbackRole, roles]);

  return (
    <FormField
      control={control as Control<TFieldValues>}
      name={name}
      render={({ field }) => {
        const selected = options.find((role) => role.id === field.value) ?? null;

        return (
          <FormItem className={className}>
            <FormLabel>{label}</FormLabel>
            <Combobox
              items={options}
              value={selected}
              onValueChange={(role) => field.onChange(role?.id ?? '')}
              itemToStringLabel={(role) => role.name}
              isItemEqualToValue={(a, b) => a.id === b.id}
              disabled={disabled || isLoading}
            >
              <FormControl>
                <ComboboxInput
                  placeholder={isLoading ? 'Cargando roles…' : placeholder}
                  disabled={disabled || isLoading}
                >
                  <InputGroupAddon>
                    <Icon />
                  </InputGroupAddon>
                </ComboboxInput>
              </FormControl>
              <ComboboxContent>
                <ComboboxEmpty>
                  {isError ? 'No se pudieron cargar los roles.' : 'No se encontraron roles.'}
                </ComboboxEmpty>
                <ComboboxList>
                  {(role: RoleOption) => (
                    <ComboboxItem key={role.id} value={role}>
                      {role.name}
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
