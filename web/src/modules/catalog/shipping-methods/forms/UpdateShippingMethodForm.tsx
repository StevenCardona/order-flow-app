import { zodResolver } from '@hookform/resolvers/zod';
import { Clock, Package } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { NumberField, SwitchField, TextareaField, TextField } from '@/components/fields';
import { FormDialogFooter } from '@/components/form-dialog';
import { Form } from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import ShippingCompanyMark from '../components/ShippingCompanyMark';
import { findShippingCompany } from '../constants/shippingCompanies';
import type { ShippingMethod } from '../types/ShippingMethods';
import {
  updateShippingMethodFormSchema,
  type UpdateShippingMethodFormValues,
} from '../types/shippingMethodFormSchema';

export type UpdateShippingMethodFormProps = {
  shippingMethod: ShippingMethod;
  onSubmit: (values: UpdateShippingMethodFormValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
};

export default function UpdateShippingMethodForm({
  shippingMethod,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: UpdateShippingMethodFormProps) {
  const form = useForm<UpdateShippingMethodFormValues>({
    resolver: zodResolver(updateShippingMethodFormSchema),
    mode: 'onTouched',
    defaultValues: {
      name: shippingMethod.name,
      description: shippingMethod.description ?? '',
      estimatedTime: shippingMethod.estimatedTime ?? '',
      price: shippingMethod.price,
      notes: shippingMethod.notes ?? '',
      isActive: shippingMethod.isActive,
    },
  });

  useEffect(() => {
    form.reset({
      name: shippingMethod.name,
      description: shippingMethod.description ?? '',
      estimatedTime: shippingMethod.estimatedTime ?? '',
      price: shippingMethod.price,
      notes: shippingMethod.notes ?? '',
      isActive: shippingMethod.isActive,
    });
  }, [form, shippingMethod]);

  const company = findShippingCompany(shippingMethod.shippingCompany);
  const companyLabel = company?.name ?? shippingMethod.shippingCompany ?? 'Sin compañía';

  return (
    <Form {...form}>
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-2">
          <Label>Compañía de envío</Label>
          <div className="flex items-center gap-2 rounded-lg border border-input bg-transparent px-3 py-2">
            <ShippingCompanyMark company={company} companyName={companyLabel} size="sm" />
            <span className="text-sm">{companyLabel}</span>
          </div>
        </div>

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

        <SwitchField
          control={form.control}
          name="isActive"
          label="Método activo"
          description="Los métodos inactivos no se ofrecen al crear pedidos."
          disabled={isSubmitting}
        />

        <FormDialogFooter
          onCancel={onCancel}
          isSubmitting={isSubmitting}
          submitLabel="Guardar cambios"
          submittingLabel="Guardando…"
        />
      </form>
    </Form>
  );
}
