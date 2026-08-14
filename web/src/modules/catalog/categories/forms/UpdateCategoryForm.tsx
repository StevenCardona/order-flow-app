import { zodResolver } from '@hookform/resolvers/zod';
import { Tag } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { ColorField, SwitchField, TextField, TextareaField } from '@/components/fields';
import { FormDialogFooter } from '@/components/form-dialog';
import { Form } from '@/components/ui/form';
import { CATEGORY_COLOR_SWATCHES } from '../constants/categoryColors';
import CategoryImageField from '../components/fields/CategoryImageField';
import CategoryIconSelector from '../components/selectors/CategoryIconSelector';
import type { Category } from '../types/Categories';
import {
  updateCategoryFormSchema,
  type UpdateCategoryFormValues,
} from '../types/categoryFormSchema';

export type UpdateCategoryFormProps = {
  category: Category;
  onSubmit: (values: UpdateCategoryFormValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
};

export default function UpdateCategoryForm({
  category,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: UpdateCategoryFormProps) {
  const form = useForm<UpdateCategoryFormValues>({
    resolver: zodResolver(updateCategoryFormSchema),
    mode: 'onTouched',
    defaultValues: {
      name: category.name,
      description: category.description ?? '',
      color: category.color ?? '',
      icon: category.icon ?? '',
      imageUrl: category.imageUrl ?? '',
      isActive: category.isActive,
    },
  });

  useEffect(() => {
    form.reset({
      name: category.name,
      description: category.description ?? '',
      color: category.color ?? '',
      icon: category.icon ?? '',
      imageUrl: category.imageUrl ?? '',
      isActive: category.isActive,
    });
  }, [form, category]);

  return (
    <Form {...form}>
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <TextField
          control={form.control}
          name="name"
          label="Nombre"
          placeholder="Ej. Café y bebidas"
          icon={Tag}
          disabled={isSubmitting}
          autoComplete="off"
        />

        <TextareaField
          control={form.control}
          name="description"
          label="Descripción"
          placeholder="Describe la categoría (opcional)"
          disabled={isSubmitting}
          rows={3}
        />

        <ColorField
          control={form.control}
          name="color"
          label="Color"
          description="Se usa como fondo del icono en el listado."
          disabled={isSubmitting}
          swatches={CATEGORY_COLOR_SWATCHES}
        />

        <CategoryIconSelector
          control={form.control}
          name="icon"
          label="Icono"
          disabled={isSubmitting}
        />

        <CategoryImageField
          control={form.control}
          name="imageUrl"
          label="Imagen"
          disabled={isSubmitting}
          showPreview
          previewUrl={category.imageUrl}
        />

        <SwitchField
          control={form.control}
          name="isActive"
          label="Categoría activa"
          description="Las categorías inactivas no se ofrecen al crear productos."
          disabled={isSubmitting}
        />

        <FormDialogFooter
          onCancel={onCancel}
          isSubmitting={isSubmitting}
          submitLabel="Guardar cambios"
          submittingLabel="Guardando…"
        />
      </form>
    </Form>
  );
}
