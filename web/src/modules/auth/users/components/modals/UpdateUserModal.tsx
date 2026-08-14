import { AlertCircle, PencilSparkles } from 'lucide-react';
import { toast } from 'sonner';

import { FormDialog, FormDialogSkeleton } from '@/components/form-dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getApiErrorMessage } from '@/lib/apis/api';
import UpdateUserForm from '../../forms/UpdateUserForm';
import { useUpdateUser } from '../../hooks/useUpdateUser';
import { useUser } from '../../hooks/useUser';
import type { UpdateUserFormValues } from '../../types/userFormSchema';

interface UpdateUserModalProps {
  id: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UpdateUserModal({ onOpenChange, open, id }: UpdateUserModalProps) {
  const { data: user, isLoading, isError, error } = useUser(id ?? '');
  const { mutate, isPending } = useUpdateUser();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: UpdateUserFormValues) => {
    if (!id) return;

    mutate(
      {
        userId: id,
        body: {
          fullName: values.fullName,
          cellphone: values.cellphone?.trim() ? values.cellphone.trim() : null,
          isActive: values.isActive,
          mustChangePassword: values.mustChangePassword,
          roleId: values.roleId,
        },
      },
      {
        onSuccess: () => {
          toast.success('Usuario actualizado');
          onOpenChange(false);
        },
        onError: (err) => {
          toast.error(getApiErrorMessage(err, 'No se pudo actualizar el usuario. Inténtalo de nuevo.'));
        },
      },
    );
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Actualizar usuario"
      description="Modifica el nombre, el celular, el rol o el estado del usuario."
      icon={PencilSparkles}
      size="md"
      isSubmitting={isPending}
    >
      {isLoading ? <FormDialogSkeleton fields={5} /> : null}

      {isError ? (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertTitle>No se pudo cargar el usuario</AlertTitle>
          <AlertDescription>
            {getApiErrorMessage(error, 'Ocurrió un error al obtener la información del usuario.')}
          </AlertDescription>
        </Alert>
      ) : null}

      {!isLoading && !isError && user?.isSystemUser ? (
        <Alert>
          <AlertCircle />
          <AlertTitle>Usuario del sistema</AlertTitle>
          <AlertDescription>Los usuarios del sistema no se pueden modificar.</AlertDescription>
        </Alert>
      ) : null}

      {!isLoading && !isError && user && !user.isSystemUser ? (
        <UpdateUserForm
          user={user}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSubmitting={isPending}
        />
      ) : null}
    </FormDialog>
  );
}
