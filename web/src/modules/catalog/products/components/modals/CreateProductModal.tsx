import { FormDialog } from '@/components/form-dialog';
import { getApiErrorMessage } from '@/lib/apis/api';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import CreateProductForm from '../../forms/CreateProductForm';
import { useCreateProduct } from '../../hooks/useCreateProduct';
import type { CreateProductFormValues } from '../../types/productFormSchema';
import { toCreateProductDTO } from '../../utils/toProductDTO';

interface CreateProductModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateProductModal({ onOpenChange, open }: CreateProductModalProps) {
  const { mutate, isPending } = useCreateProduct();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: CreateProductFormValues) => {
    mutate(toCreateProductDTO(values), {
      onSuccess: () => {
        toast.success('Producto creado');
        onOpenChange(false);
      },
      onError: (error) => {
        toast.error(getApiErrorMessage(error, 'No se pudo crear el producto. Inténtalo de nuevo.'));
      },
    });
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Crear producto"
      description="Define categoría, SKU, precios y si el producto es frágil."
      icon={Plus}
      size="lg"
      isSubmitting={isPending}
    >
      <CreateProductForm onSubmit={handleSubmit} onCancel={handleCancel} isSubmitting={isPending} />
    </FormDialog>
  );
}
