import { Plus } from 'lucide-react';
import { toast } from 'sonner';

import { FormDialog } from '@/components/form-dialog';
import { getApiErrorMessage } from '@/lib/apis/api';
import CreateRoleForm from '../../forms/CreateRoleForm';
import { useCreateRole } from '../../hooks/useCreateRole';
import type { CreateRoleFormValues } from '../../types/roleFormSchema';

interface CreateRoleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateRoleModal({ onOpenChange, open }: CreateRoleModalProps) {
  const { mutate, isPending } = useCreateRole();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: CreateRoleFormValues) => {
    mutate(
      {
        name: values.name,
        description: values.description?.trim() ? values.description.trim() : null,
        createdBy: null,
      },
      {
        onSuccess: () => {
          toast.success('Rol creado');
          onOpenChange(false);
        },
        onError: (error) => {
          toast.error(getApiErrorMessage(error, 'No se pudo crear el rol. Inténtalo de nuevo.'));
        },
      },
    );
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Crear rol"
      description="Define un nuevo rol para controlar el acceso en la aplicación."
      icon={Plus}
      size="md"
      isSubmitting={isPending}
    >
      <CreateRoleForm onSubmit={handleSubmit} onCancel={handleCancel} isSubmitting={isPending} />
    </FormDialog>
  );
}
