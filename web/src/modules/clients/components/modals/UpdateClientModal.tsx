import { AlertCircle, PencilSparkles } from 'lucide-react';
import { toast } from 'sonner';

import { FormDialog, FormDialogSkeleton } from '@/components/form-dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getApiErrorMessage } from '@/lib/apis/api';
import UpdateClientForm from '../../forms/UpdateClientForm';
import { useClient } from '../../hooks/useClient';
import { useUpdateClient } from '../../hooks/useUpdateClient';
import type { UpdateClientFormValues } from '../../types/clientFormSchema';
import type { Client, ClientGender, UpdateClientDTO } from '../../types/Clients';

function emptyToNull(value?: string): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function toUpdateDto(values: UpdateClientFormValues): UpdateClientDTO {
  return {
    fullName: values.fullName.trim(),
    cellphone: emptyToNull(values.cellphone),
    email: emptyToNull(values.email),
    city: emptyToNull(values.city),
    howMeetUs: emptyToNull(values.howMeetUs),
    gender: values.gender ? (values.gender as ClientGender) : null,
    canRemarketing: values.canRemarketing,
    isActive: values.isActive,
  };
}

interface UpdateClientModalProps {
  id: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated?: (client: Client) => void;
}

export default function UpdateClientModal({
  id,
  open,
  onOpenChange,
  onUpdated,
}: UpdateClientModalProps) {
  const { data: client, isLoading, isError, error } = useClient(id ?? '');
  const { mutate, isPending } = useUpdateClient();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: UpdateClientFormValues) => {
    if (!id) return;

    mutate(
      { clientId: id, body: toUpdateDto(values) },
      {
        onSuccess: (updated) => {
          toast.success('Cliente actualizado');
          onUpdated?.(updated);
          onOpenChange(false);
        },
        onError: (err) => {
          toast.error(getApiErrorMessage(err, 'No se pudo actualizar el cliente. Inténtalo de nuevo.'));
        },
      },
    );
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Editar cliente"
      description="Actualiza los datos de contacto del cliente."
      icon={PencilSparkles}
      size="md"
      isSubmitting={isPending}
    >
      {isLoading ? <FormDialogSkeleton fields={6} /> : null}

      {isError ? (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertTitle>No se pudo cargar el cliente</AlertTitle>
          <AlertDescription>
            {getApiErrorMessage(error, 'Ocurrió un error al obtener la información del cliente.')}
          </AlertDescription>
        </Alert>
      ) : null}

      {!isLoading && !isError && client ? (
        <UpdateClientForm
          client={client}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSubmitting={isPending}
        />
      ) : null}
    </FormDialog>
  );
}
