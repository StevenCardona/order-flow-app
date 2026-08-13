import type { Control, FieldPath, FieldValues } from 'react-hook-form';

export type FieldBaseProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  control: Control<TFieldValues>;
  name: TName;
  label: string;
  description?: string;
  disabled?: boolean;
  className?: string;
};

export type FieldWithPlaceholderProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldBaseProps<TFieldValues, TName> & {
  placeholder?: string;
};
