import { Plus } from 'lucide-react';
import { toast } from 'sonner';

import { FormDialog } from '@/components/form-dialog';
import { getApiErrorMessage } from '@/lib/apis/api';
import CreateCategoryForm from '../../forms/CreateCategoryForm';
import { useCreateCategory } from '../../hooks/useCreateCategory';
import { resolveImagePayload } from '../../services/categoryImage.service';
import type { CreateCategoryFormValues } from '../../types/categoryFormSchema';

interface CreateCategoryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function emptyToNull(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export default function CreateCategoryModal({ onOpenChange, open }: CreateCategoryModalProps) {
  const { mutate, isPending } = useCreateCategory();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: CreateCategoryFormValues) => {
    mutate(
      {
        name: values.name,
        description: emptyToNull(values.description),
        color: emptyToNull(values.color),
        icon: emptyToNull(values.icon),
        imageUrl: resolveImagePayload(values.imageUrl),
      },
      {
        onSuccess: () => {
          toast.success('Categoría creada');
          onOpenChange(false);
        },
        onError: (error) => {
          toast.error(getApiErrorMessage(error, 'No se pudo crear la categoría. Inténtalo de nuevo.'));
        },
      },
    );
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Crear categoría"
      description="Define el nombre, color, icono e imagen de la categoría."
      icon={Plus}
      size="md"
      isSubmitting={isPending}
    >
      <CreateCategoryForm onSubmit={handleSubmit} onCancel={handleCancel} isSubmitting={isPending} />
    </FormDialog>
  );
}
