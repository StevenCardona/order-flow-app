import { zodResolver } from '@hookform/resolvers/zod';
import { Clock, Package } from 'lucide-react';
import { useForm } from 'react-hook-form';

import { NumberField, TextareaField, TextField } from '@/components/fields';
import { FormDialogFooter } from '@/components/form-dialog';
import { Form } from '@/components/ui/form';
import ShippingCompanySelector, {
  applyShippingCompanyPreset,
} from '../components/selectors/ShippingCompanySelector';
import {
  createShippingMethodFormSchema,
  type CreateShippingMethodFormValues,
} from '../types/shippingMethodFormSchema';

export type CreateShippingMethodFormProps = {
  onSubmit: (values: CreateShippingMethodFormValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
};

export default function CreateShippingMethodForm({
  onSubmit,
  onCancel,
  isSubmitting = false,
}: CreateShippingMethodFormProps) {
  const form = useForm<CreateShippingMethodFormValues>({
    resolver: zodResolver(createShippingMethodFormSchema),
    mode: 'onTouched',
    defaultValues: {
      shippingCompany: '',
      name: '',
      description: '',
      estimatedTime: '',
      price: '',
      notes: '',
    },
  });

  return (
    <Form {...form}>
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <ShippingCompanySelector
          control={form.control}
          name="shippingCompany"
          label="Compañía de envío"
          placeholder="Buscar compañía…"
          disabled={isSubmitting}
          onCompanyChange={(company) => applyShippingCompanyPreset(form.setValue, company)}
        />

        <TextField
          control={form.control}
          name="name"
          label="Nombre del método"
          placeholder="Ej. Servientrega estándar"
          icon={Package}
          disabled={isSubmitting}
          autoComplete="off"
        />

        <TextareaField
          control={form.control}
          name="description"
          label="Descripción"
          placeholder="Describe el tipo de envío (opcional)"
          disabled={isSubmitting}
          rows={2}
        />

        <div className="flex gap-3">
          <TextField
            className="min-w-0 flex-1"
            control={form.control}
            name="estimatedTime"
            label="Tiempo estimado"
            placeholder="Ej. 2-4 días hábiles"
            icon={Clock}
            disabled={isSubmitting}
            autoComplete="off"
          />

          <NumberField
            className="min-w-0 flex-1"
            control={form.control}
            name="price"
            label="Precio"
            placeholder="12000"
            min={0}
            step="1"
            disabled={isSubmitting}
          />
        </div>

        <TextareaField
          control={form.control}
          name="notes"
          label="Notas"
          placeholder="Cobertura, restricciones u observaciones (opcional)"
          disabled={isSubmitting}
          rows={2}
        />

        <FormDialogFooter
          onCancel={onCancel}
          isSubmitting={isSubmitting}
          submitLabel="Crear método"
          submittingLabel="Creando…"
        />
      </form>
    </Form>
  );
}
