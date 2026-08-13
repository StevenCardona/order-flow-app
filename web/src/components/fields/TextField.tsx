import type { LucideIcon } from 'lucide-react';
import type { Control, FieldPath, FieldValues } from 'react-hook-form';

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import type { FieldWithPlaceholderProps } from './types';

type TextFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldWithPlaceholderProps<TFieldValues, TName> & {
  type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'search';
  icon?: LucideIcon;
  autoComplete?: string;
};

export function TextField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  disabled,
  className,
  placeholder,
  type = 'text',
  icon: Icon,
  autoComplete,
}: TextFieldProps<TFieldValues, TName>) {
  return (
    <FormField
      control={control as Control<TFieldValues>}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          <FormLabel>{label}</FormLabel>
          {Icon ? (
            <InputGroup>
              <InputGroupAddon>
                <Icon />
              </InputGroupAddon>
              <FormControl>
                <InputGroupInput
                  type={type}
                  placeholder={placeholder}
                  disabled={disabled}
                  autoComplete={autoComplete}
                  {...field}
                  value={field.value ?? ''}
                />
              </FormControl>
            </InputGroup>
          ) : (
            <FormControl>
              <Input
                type={type}
                placeholder={placeholder}
                disabled={disabled}
                autoComplete={autoComplete}
                {...field}
                value={field.value ?? ''}
              />
            </FormControl>
          )}
          {description ? <FormDescription>{description}</FormDescription> : null}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
