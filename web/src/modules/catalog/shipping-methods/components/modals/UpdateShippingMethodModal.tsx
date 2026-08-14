import { AlertCircle, PencilSparkles } from 'lucide-react';
import { toast } from 'sonner';

import { FormDialog, FormDialogSkeleton } from '@/components/form-dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getApiErrorMessage } from '@/lib/apis/api';
import UpdateShippingMethodForm from '../../forms/UpdateShippingMethodForm';
import { useShippingMethod } from '../../hooks/useShippingMethod';
import { useUpdateShippingMethod } from '../../hooks/useUpdateShippingMethod';
import type { UpdateShippingMethodFormValues } from '../../types/shippingMethodFormSchema';

interface UpdateShippingMethodModalProps {
  id: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UpdateShippingMethodModal({
  onOpenChange,
  open,
  id,
}: UpdateShippingMethodModalProps) {
  const { data: shippingMethod, isLoading, isError, error } = useShippingMethod(id ?? '');
  const { mutate, isPending } = useUpdateShippingMethod();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: UpdateShippingMethodFormValues) => {
    if (!id) return;

    mutate(
      {
        id,
        body: {
          name: values.name,
          description: values.description?.trim() ? values.description.trim() : null,
          estimatedTime: values.estimatedTime?.trim() ? values.estimatedTime.trim() : null,
          price: values.price,
          notes: values.notes?.trim() ? values.notes.trim() : null,
          isActive: values.isActive,
        },
      },
      {
        onSuccess: () => {
          toast.success('Método de envío actualizado');
          onOpenChange(false);
        },
        onError: (err) => {
          toast.error(getApiErrorMessage(err, 'No se pudo actualizar el método de envío. Inténtalo de nuevo.'));
        },
      },
    );
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Actualizar método de envío"
      description="Modifica el nombre, tiempos, precio o estado. La compañía no se puede cambiar."
      icon={PencilSparkles}
      size="lg"
      isSubmitting={isPending}
    >
      {isLoading ? <FormDialogSkeleton fields={6} /> : null}

      {isError ? (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertTitle>No se pudo cargar el método de envío</AlertTitle>
          <AlertDescription>
            {getApiErrorMessage(error, 'Ocurrió un error al obtener la información del método de envío.')}
          </AlertDescription>
        </Alert>
      ) : null}

      {!isLoading && !isError && shippingMethod ? (
        <UpdateShippingMethodForm
          shippingMethod={shippingMethod}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSubmitting={isPending}
        />
      ) : null}
    </FormDialog>
  );
}
