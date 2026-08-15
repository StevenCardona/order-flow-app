import { Plus } from 'lucide-react';
import { toast } from 'sonner';

import { FormDialog } from '@/components/form-dialog';
import { getApiErrorMessage } from '@/lib/apis/api';
import CreateClientForm from '../../forms/CreateClientForm';
import { useCreateClient } from '../../hooks/useCreateClient';
import type { CreateClientFormValues } from '../../types/clientFormSchema';
import type { Client, ClientGender, CreateClientDTO } from '../../types/Clients';

function emptyToNull(value?: string): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function toCreateDto(values: CreateClientFormValues): CreateClientDTO {
  return {
    fullName: values.fullName.trim(),
    document: emptyToNull(values.document),
    cellphone: emptyToNull(values.cellphone),
    email: emptyToNull(values.email),
    city: emptyToNull(values.city),
    howMeetUs: emptyToNull(values.howMeetUs),
    gender: values.gender ? (values.gender as ClientGender) : null,
    canRemarketing: values.canRemarketing,
  };
}

interface CreateClientModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated?: (client: Client) => void;
}

export default function CreateClientModal({ open, onOpenChange, onCreated }: CreateClientModalProps) {
  const { mutate, isPending } = useCreateClient();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: CreateClientFormValues) => {
    mutate(toCreateDto(values), {
      onSuccess: (client) => {
        toast.success('Cliente creado');
        onCreated?.(client);
        onOpenChange(false);
      },
      onError: (error) => {
        toast.error(getApiErrorMessage(error, 'No se pudo crear el cliente. Inténtalo de nuevo.'));
      },
    });
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Crear cliente"
      description="Registra un cliente para asociarlo a un pedido."
      icon={Plus}
      size="md"
      isSubmitting={isPending}
    >
      <CreateClientForm onSubmit={handleSubmit} onCancel={handleCancel} isSubmitting={isPending} />
    </FormDialog>
  );
}
