import { AlertCircle, PencilSparkles } from 'lucide-react';
import { toast } from 'sonner';

import { FormDialog, FormDialogSkeleton } from '@/components/form-dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getApiErrorMessage } from '@/lib/apis/api';
import UpdateRoleForm from '../../forms/UpdateRoleForm';
import { useRole } from '../../hooks/useRole';
import { useUpdateRole } from '../../hooks/useUpdateRole';
import type { UpdateRoleFormValues } from '../../types/roleFormSchema';

interface UpdateRoleModalProps {
  id: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UpdateRoleModal({ onOpenChange, open, id }: UpdateRoleModalProps) {
  const { data: role, isLoading, isError, error } = useRole(id ?? '');
  const { mutate, isPending } = useUpdateRole();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: UpdateRoleFormValues) => {
    if (!id) return;

    mutate(
      {
        roleId: id,
        body: {
          name: values.name,
          description: values.description?.trim() ? values.description.trim() : null,
          isActive: values.isActive,
        },
      },
      {
        onSuccess: () => {
          toast.success('Rol actualizado');
          onOpenChange(false);
        },
        onError: (err) => {
          toast.error(getApiErrorMessage(err, 'No se pudo actualizar el rol. Inténtalo de nuevo.'));
        },
      },
    );
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Actualizar rol"
      description="Modifica el nombre, la descripción o el estado del rol."
      icon={PencilSparkles}
      size="md"
      isSubmitting={isPending}
    >
      {isLoading ? <FormDialogSkeleton fields={3} /> : null}

      {isError ? (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertTitle>No se pudo cargar el rol</AlertTitle>
          <AlertDescription>
            {getApiErrorMessage(error, 'Ocurrió un error al obtener la información del rol.')}
          </AlertDescription>
        </Alert>
      ) : null}

      {!isLoading && !isError && role?.isSystemRole ? (
        <Alert>
          <AlertCircle />
          <AlertTitle>Rol del sistema</AlertTitle>
          <AlertDescription>Los roles del sistema no se pueden modificar.</AlertDescription>
        </Alert>
      ) : null}

      {!isLoading && !isError && role && !role.isSystemRole ? (
        <UpdateRoleForm
          role={role}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSubmitting={isPending}
        />
      ) : null}
    </FormDialog>
  );
}
