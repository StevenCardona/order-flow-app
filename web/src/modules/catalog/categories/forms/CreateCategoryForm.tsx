import { zodResolver } from '@hookform/resolvers/zod';
import { Tag } from 'lucide-react';
import { useForm } from 'react-hook-form';

import { ColorField, TextField, TextareaField } from '@/components/fields';
import { FormDialogFooter } from '@/components/form-dialog';
import { Form } from '@/components/ui/form';
import { CATEGORY_COLOR_SWATCHES } from '../constants/categoryColors';
import CategoryImageField from '../components/fields/CategoryImageField';
import CategoryIconSelector from '../components/selectors/CategoryIconSelector';
import {
  createCategoryFormSchema,
  type CreateCategoryFormValues,
} from '../types/categoryFormSchema';

export type CreateCategoryFormProps = {
  onSubmit: (values: CreateCategoryFormValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
};

export default function CreateCategoryForm({
  onSubmit,
  onCancel,
  isSubmitting = false,
}: CreateCategoryFormProps) {
  const form = useForm<CreateCategoryFormValues>({
    resolver: zodResolver(createCategoryFormSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      description: '',
      color: '',
      icon: '',
      imageUrl: '',
    },
  });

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
        />

        <FormDialogFooter
          onCancel={onCancel}
          isSubmitting={isSubmitting}
          submitLabel="Crear categoría"
          submittingLabel="Creando…"
        />
      </form>
    </Form>
  );
}
