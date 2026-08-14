import type { Control, FieldPath, FieldValues } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import type { FieldBaseProps } from './types';

const DEFAULT_COLOR_SWATCHES = [
  '#6F4E37',
  '#C4A35A',
  '#2E5A88',
  '#8B5E3C',
  '#3D3D3D',
  '#8B4513',
  '#16A34A',
  '#DC2626',
  '#7C3AED',
  '#0EA5E9',
  '#EA580C',
  '#DB2777',
] as const;

type ColorFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldBaseProps<TFieldValues, TName> & {
  swatches?: readonly string[];
};

function normalizeHex(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return trimmed.startsWith('#') ? trimmed.toUpperCase() : `#${trimmed.toUpperCase()}`;
}

export function ColorField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  disabled,
  className,
  swatches = DEFAULT_COLOR_SWATCHES,
}: ColorFieldProps<TFieldValues, TName>) {
  return (
    <FormField
      control={control as Control<TFieldValues>}
      name={name}
      render={({ field }) => {
        const current = typeof field.value === 'string' ? field.value : '';

        return (
          <FormItem className={className}>
            <FormLabel>{label}</FormLabel>
            <Popover>
              <FormControl>
                <PopoverTrigger
                  disabled={disabled}
                  render={
                    <Button
                      type="button"
                      variant="outline"
                      disabled={disabled}
                      className="w-full justify-start gap-2"
                    />
                  }
                >
                  <span
                    className={cn(
                      'size-4 shrink-0 rounded-sm border border-border',
                      !current && 'bg-muted',
                    )}
                    style={current ? { backgroundColor: current } : undefined}
                  />
                  <span className={cn('truncate', !current && 'text-muted-foreground')}>
                    {current || 'Seleccionar color'}
                  </span>
                </PopoverTrigger>
              </FormControl>
              <PopoverContent align="start" className="w-64">
                <div className="grid grid-cols-6 gap-1.5">
                  {swatches.map((swatch) => (
                    <button
                      key={swatch}
                      type="button"
                      title={swatch}
                      disabled={disabled}
                      className={cn(
                        'size-7 rounded-md border border-border ring-offset-background',
                        current.toUpperCase() === swatch.toUpperCase() &&
                          'ring-2 ring-ring ring-offset-2',
                      )}
                      style={{ backgroundColor: swatch }}
                      onClick={() => field.onChange(swatch)}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    value={current}
                    placeholder="#6F4E37"
                    disabled={disabled}
                    onChange={(event) => field.onChange(normalizeHex(event.target.value))}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={disabled || !current}
                    onClick={() => field.onChange('')}
                  >
                    Quitar
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
            {description ? <FormDescription>{description}</FormDescription> : null}
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
