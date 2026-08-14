import { FormDialog } from '@/components/form-dialog';
import { getApiErrorMessage } from '@/lib/apis/api';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import CreateShippingMethodForm from '../../forms/CreateShippingMethodForm';
import { useCreateShippingMethod } from '../../hooks/useCreateShippingMethod';
import type { CreateShippingMethodFormValues } from '../../types/shippingMethodFormSchema';

interface CreateShippingMethodModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateShippingMethodModal({ onOpenChange, open }: CreateShippingMethodModalProps) {
  const { mutate, isPending } = useCreateShippingMethod();

  const handleCancel = () => {
    if (isPending) return;
    onOpenChange(false);
  };

  const handleSubmit = (values: CreateShippingMethodFormValues) => {
    mutate(
      {
        shippingCompany: values.shippingCompany,
        name: values.name,
        description: values.description?.trim() ? values.description.trim() : null,
        estimatedTime: values.estimatedTime?.trim() ? values.estimatedTime.trim() : null,
        price: values.price,
        notes: values.notes?.trim() ? values.notes.trim() : null,
      },
      {
        onSuccess: () => {
          toast.success('Método de envío creado');
          onOpenChange(false);
        },
        onError: (error) => {
          toast.error(getApiErrorMessage(error, 'No se pudo crear el método de envío. Inténtalo de nuevo.'));
        },
      },
    );
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Crear método de envío"
      description="Elige una compañía para precargar tiempos y precios. Puedes ajustar los datos antes de guardar."
      icon={Plus}
      size="lg"
      isSubmitting={isPending}
    >
      <CreateShippingMethodForm onSubmit={handleSubmit} onCancel={handleCancel} isSubmitting={isPending} />
    </FormDialog>
  );
}
