import { PencilSparkles } from 'lucide-react';
import { toast } from 'sonner';

import { FormDialog } from '@/components/form-dialog';
import { getApiErrorMessage } from '@/lib/apis/api';
import UpdateClientForm from '../../forms/UpdateClientForm';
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
  client: Client | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated?: (client: Client) => void;
}

export default function UpdateClientModal({
  client,
  open,
  onOpenChange,
  onUpdated,
}: UpdateClientModalProps) {
  const { mutate, isPending } = useUpdateClient();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: UpdateClientFormValues) => {
    if (!client) return;

    mutate(
      { clientId: client.id, body: toUpdateDto(values) },
      {
        onSuccess: (updated) => {
          toast.success('Cliente actualizado');
          onUpdated?.(updated);
          onOpenChange(false);
        },
        onError: (error) => {
          toast.error(getApiErrorMessage(error, 'No se pudo actualizar el cliente. Inténtalo de nuevo.'));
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
      {client ? (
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
