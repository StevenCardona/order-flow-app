import { AlertCircle, PencilSparkles } from 'lucide-react';
import { toast } from 'sonner';

import { FormDialog, FormDialogSkeleton } from '@/components/form-dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getApiErrorMessage } from '@/lib/apis/api';
import UpdateCategoryForm from '../../forms/UpdateCategoryForm';
import { useCategory } from '../../hooks/useCategory';
import { useUpdateCategory } from '../../hooks/useUpdateCategory';
import { resolveImagePayload } from '../../services/categoryImage.service';
import type { UpdateCategoryFormValues } from '../../types/categoryFormSchema';

interface UpdateCategoryModalProps {
  id: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function emptyToNull(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export default function UpdateCategoryModal({ onOpenChange, open, id }: UpdateCategoryModalProps) {
  const { data: category, isLoading, isError, error } = useCategory(id ?? '');
  const { mutate, isPending } = useUpdateCategory();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: UpdateCategoryFormValues) => {
    if (!id) return;

    mutate(
      {
        categoryId: id,
        body: {
          name: values.name,
          description: emptyToNull(values.description),
          color: emptyToNull(values.color),
          icon: emptyToNull(values.icon),
          imageUrl: resolveImagePayload(values.imageUrl),
          isActive: values.isActive,
        },
      },
      {
        onSuccess: () => {
          toast.success('Categoría actualizada');
          onOpenChange(false);
        },
        onError: (err) => {
          toast.error(getApiErrorMessage(err, 'No se pudo actualizar la categoría. Inténtalo de nuevo.'));
        },
      },
    );
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Actualizar categoría"
      description="Modifica los datos o el estado de la categoría."
      icon={PencilSparkles}
      size="md"
      isSubmitting={isPending}
    >
      {isLoading ? <FormDialogSkeleton fields={6} /> : null}

      {isError ? (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertTitle>No se pudo cargar la categoría</AlertTitle>
          <AlertDescription>
            {getApiErrorMessage(error, 'Ocurrió un error al obtener la información de la categoría.')}
          </AlertDescription>
        </Alert>
      ) : null}

      {!isLoading && !isError && category ? (
        <UpdateCategoryForm
          category={category}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSubmitting={isPending}
        />
      ) : null}
    </FormDialog>
  );
}
