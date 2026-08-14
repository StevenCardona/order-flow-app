import { zodResolver } from '@hookform/resolvers/zod';
import { FingerprintPattern, Mail, Smartphone, User, UserShield } from 'lucide-react';
import { useForm } from 'react-hook-form';

import { TextField } from '@/components/fields';
import { FormDialogFooter } from '@/components/form-dialog';
import { Form } from '@/components/ui/form';
import ActiveRolesSelector from '../../roles/components/selectors/ActiveRolesSelector';
import { createUserFormSchema, type CreateUserFormValues } from '../types/userFormSchema';

export type CreateUserFormProps = {
  onSubmit: (values: CreateUserFormValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
};

export default function CreateUserForm({ onSubmit, onCancel, isSubmitting = false }: CreateUserFormProps) {
  const form = useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserFormSchema),
    mode: 'onTouched',
    defaultValues: {
      username: '',
      email: '',
      fullName: '',
      document: '',
      cellphone: '',
      roleId: '',
    },
  });

  return (
    <Form {...form}>
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <TextField
          control={form.control}
          name="fullName"
          label="Nombre Completo"
          placeholder="Ej. Santiago cruz"
          icon={User}
          disabled={isSubmitting}
          autoComplete="off"
        />

        <TextField
          control={form.control}
          name="username"
          label="Usuario"
          placeholder="Ej. santiago.cruz21"
          icon={UserShield}
          disabled={isSubmitting}
          autoComplete="off"
        />

        <TextField
          control={form.control}
          name="email"
          label="Correo"
          placeholder="Ej. santiago.cruz21@gmail.com"
          icon={Mail}
          disabled={isSubmitting}
          autoComplete="off"
        />

        <div className="flex gap-3">
          <TextField
            control={form.control}
            name="document"
            label="Documento"
            placeholder="Ej. 12054825"
            icon={FingerprintPattern}
            disabled={isSubmitting}
            autoComplete="off"
          />

          <TextField
            control={form.control}
            name="cellphone"
            label="Celular"
            placeholder="Ej. 3447584102"
            icon={Smartphone}
            disabled={isSubmitting}
            autoComplete="off"
          />
        </div>

        <ActiveRolesSelector
          control={form.control}
          name="roleId"
          label="Rol"
          placeholder="Buscar rol…"
          disabled={isSubmitting}
        />

        <FormDialogFooter
          onCancel={onCancel}
          isSubmitting={isSubmitting}
          submitLabel="Crear usuario"
          submittingLabel="Creando…"
        />
      </form>
    </Form>
  );
}
