import { AlertCircle, PencilSparkles } from 'lucide-react';
import { toast } from 'sonner';

import { FormDialog, FormDialogSkeleton } from '@/components/form-dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getApiErrorMessage } from '@/lib/apis/api';
import UpdateProductForm from '../../forms/UpdateProductForm';
import { useProduct } from '../../hooks/useProduct';
import { useUpdateProduct } from '../../hooks/useUpdateProduct';
import type { UpdateProductFormValues } from '../../types/productFormSchema';
import { toUpdateProductDTO } from '../../utils/toProductDTO';

interface UpdateProductModalProps {
  id: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UpdateProductModal({ onOpenChange, open, id }: UpdateProductModalProps) {
  const { data: product, isLoading, isError, error } = useProduct(id ?? '');
  const { mutate, isPending } = useUpdateProduct();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: UpdateProductFormValues) => {
    if (!id) return;

    mutate(
      {
        id,
        body: toUpdateProductDTO(values),
      },
      {
        onSuccess: () => {
          toast.success('Producto actualizado');
          onOpenChange(false);
        },
        onError: (err) => {
          toast.error(getApiErrorMessage(err, 'No se pudo actualizar el producto. Inténtalo de nuevo.'));
        },
      },
    );
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Actualizar producto"
      description="Modifica categoría, precios, stock o el estado del producto."
      icon={PencilSparkles}
      size="lg"
      isSubmitting={isPending}
    >
      {isLoading ? <FormDialogSkeleton fields={8} /> : null}

      {isError ? (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertTitle>No se pudo cargar el producto</AlertTitle>
          <AlertDescription>
            {getApiErrorMessage(error, 'Ocurrió un error al obtener la información del producto.')}
          </AlertDescription>
        </Alert>
      ) : null}

      {!isLoading && !isError && product ? (
        <UpdateProductForm
          product={product}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSubmitting={isPending}
        />
      ) : null}
    </FormDialog>
  );
}
