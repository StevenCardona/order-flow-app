import { zodResolver } from '@hookform/resolvers/zod';
import { Shield } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { SwitchField, TextField, TextareaField } from '@/components/fields';
import { FormDialogFooter } from '@/components/form-dialog';
import { Form } from '@/components/ui/form';
import type { Role } from '../types/Roles';
import {
  updateRoleFormSchema,
  type UpdateRoleFormValues,
} from '../types/roleFormSchema';

export type UpdateRoleFormProps = {
  role: Role;
  onSubmit: (values: UpdateRoleFormValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
};

export default function UpdateRoleForm({
  role,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: UpdateRoleFormProps) {
  const form = useForm<UpdateRoleFormValues>({
    resolver: zodResolver(updateRoleFormSchema),
    mode: 'onTouched',
    defaultValues: {
      name: role.name,
      description: role.description ?? '',
      isActive: role.isActive,
    },
  });

  useEffect(() => {
    form.reset({
      name: role.name,
      description: role.description ?? '',
      isActive: role.isActive,
    });
  }, [form, role]);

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

        <SwitchField
          control={form.control}
          name="isActive"
          label="Rol activo"
          description="Los roles inactivos no se asignan a nuevos usuarios."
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
