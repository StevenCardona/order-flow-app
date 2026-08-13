import { zodResolver } from '@hookform/resolvers/zod';
import { Shield } from 'lucide-react';
import { useForm } from 'react-hook-form';

import { TextField, TextareaField } from '@/components/fields';
import { FormDialogFooter } from '@/components/form-dialog';
import { Form } from '@/components/ui/form';
import {
  createRoleFormSchema,
  type CreateRoleFormValues,
} from '../types/roleFormSchema';

export type CreateRoleFormProps = {
  onSubmit: (values: CreateRoleFormValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
};

export default function CreateRoleForm({
  onSubmit,
  onCancel,
  isSubmitting = false,
}: CreateRoleFormProps) {
  const form = useForm<CreateRoleFormValues>({
    resolver: zodResolver(createRoleFormSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      description: '',
    },
  });

  return (
    <Form {...form}>
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <TextField
          control={form.control}
          name="name"
          label="Nombre"
          placeholder="Ej. Vendedor"
          icon={Shield}
          disabled={isSubmitting}
          autoComplete="off"
        />

        <TextareaField
          control={form.control}
          name="description"
          label="Descripción"
          placeholder="Describe el propósito de este rol (opcional)"
          disabled={isSubmitting}
          rows={3}
        />

        <FormDialogFooter
          onCancel={onCancel}
          isSubmitting={isSubmitting}
          submitLabel="Crear rol"
          submittingLabel="Creando…"
        />
      </form>
    </Form>
  );
}
