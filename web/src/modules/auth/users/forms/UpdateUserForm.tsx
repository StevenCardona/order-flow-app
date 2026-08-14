import { zodResolver } from '@hookform/resolvers/zod';
import { FingerprintPattern, Mail, Smartphone, User as UserIcon, UserShield } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { SwitchField, TextField } from '@/components/fields';
import { FormDialogFooter } from '@/components/form-dialog';
import { Form } from '@/components/ui/form';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import ActiveRolesSelector from '../../roles/components/selectors/ActiveRolesSelector';
import type { User } from '../types/Users';
import { updateUserFormSchema, type UpdateUserFormValues } from '../types/userFormSchema';

export type UpdateUserFormProps = {
  user: User;
  onSubmit: (values: UpdateUserFormValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
};

export default function UpdateUserForm({
  user,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: UpdateUserFormProps) {
  const form = useForm<UpdateUserFormValues>({
    resolver: zodResolver(updateUserFormSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: user.fullName,
      cellphone: user.cellphone ?? '',
      roleId: user.roleId,
      isActive: user.isActive,
      mustChangePassword: user.mustChangePassword,
    },
  });

  useEffect(() => {
    form.reset({
      fullName: user.fullName,
      cellphone: user.cellphone ?? '',
      roleId: user.roleId,
      isActive: user.isActive,
      mustChangePassword: user.mustChangePassword,
    });
  }, [form, user]);

  return (
    <Form {...form}>
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <TextField
          control={form.control}
          name="fullName"
          label="Nombre Completo"
          placeholder="Ej. Santiago cruz"
          icon={UserIcon}
          disabled={isSubmitting}
          autoComplete="off"
        />

        <div className="grid gap-2">
          <Label>Usuario</Label>
          <InputGroup>
            <InputGroupAddon>
              <UserShield />
            </InputGroupAddon>
            <InputGroupInput value={user.username} disabled />
          </InputGroup>
        </div>

        <div className="grid gap-2">
          <Label>Correo</Label>
          <InputGroup>
            <InputGroupAddon>
              <Mail />
            </InputGroupAddon>
            <InputGroupInput value={user.email} disabled />
          </InputGroup>
        </div>

        <div className="flex gap-3">
          <div className="grid min-w-0 flex-1 gap-2">
            <Label>Documento</Label>
            <InputGroup>
              <InputGroupAddon>
                <FingerprintPattern />
              </InputGroupAddon>
              <InputGroupInput value={user.document} disabled />
            </InputGroup>
          </div>

          <TextField
            className="min-w-0 flex-1"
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
          fallbackRole={{ id: user.roleId, name: user.roleName }}
        />

        <SwitchField
          control={form.control}
          name="isActive"
          label="Usuario activo"
          description="Los usuarios inactivos no pueden iniciar sesión."
          disabled={isSubmitting}
        />

        <SwitchField
          control={form.control}
          name="mustChangePassword"
          label="Debe cambiar la contraseña"
          description="El usuario tendra la contraseña por defecto, debera cambiarla en el próximo inicio de sesión."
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
