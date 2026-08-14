import { FormDialog } from '@/components/form-dialog';
import { getApiErrorMessage } from '@/lib/apis/api';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { useCreateUser } from '../../hooks/useCreateUser';
import type { CreateUserFormValues } from '../../types/userFormSchema';
import CreateUserForm from '../../forms/CreateUserForm';

interface CreateUserModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateUserModal({ onOpenChange, open }: CreateUserModalProps) {
  const { mutate, isPending } = useCreateUser();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: CreateUserFormValues) => {
    mutate(
      {
        username: values.username,
        cellphone: values.cellphone?.trim() ? values.cellphone.trim() : null,
        email: values.email,
        fullName: values.fullName,
        document: values.document,
        roleId: values.roleId,
        createdBy: null,
      },
      {
        onSuccess: () => {
          toast.success('Usuario creado');
          onOpenChange(false);
        },
        onError: (error) => {
          toast.error(getApiErrorMessage(error, 'No se pudo crear el usuario. Inténtalo de nuevo.'));
        },
      },
    );
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Crear usuario"
      description="Crea un nuevo usuario para acceder a la aplicación."
      icon={Plus}
      size="md"
      isSubmitting={isPending}
    >
      <CreateUserForm onSubmit={handleSubmit} onCancel={handleCancel} isSubmitting={isPending} />
    </FormDialog>
  );
}
