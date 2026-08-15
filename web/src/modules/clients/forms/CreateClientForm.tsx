import { zodResolver } from '@hookform/resolvers/zod';
import { FingerprintPattern, Mail, MapPin, Smartphone, User } from 'lucide-react';
import { useForm } from 'react-hook-form';

import { RadioGroupField, SwitchField, TextField } from '@/components/fields';
import { FormDialogFooter } from '@/components/form-dialog';
import { Form } from '@/components/ui/form';
import { CLIENT_GENDER_LABEL, CLIENT_GENDERS } from '../types/Clients';
import { createClientFormSchema, type CreateClientFormValues } from '../types/clientFormSchema';

const GENDER_OPTIONS = [
  { value: '', label: 'Sin especificar' },
  ...CLIENT_GENDERS.map((value) => ({ value, label: CLIENT_GENDER_LABEL[value] })),
];

export type CreateClientFormProps = {
  onSubmit: (values: CreateClientFormValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
};

export default function CreateClientForm({
  onSubmit,
  onCancel,
  isSubmitting = false,
}: CreateClientFormProps) {
  const form = useForm<CreateClientFormValues>({
    resolver: zodResolver(createClientFormSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      document: '',
      cellphone: '',
      email: '',
      city: '',
      howMeetUs: '',
      gender: '',
      canRemarketing: false,
    },
  });

  return (
    <Form {...form}>
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <TextField
          control={form.control}
          name="fullName"
          label="Nombre completo"
          placeholder="Ej. Ana Pérez"
          icon={User}
          disabled={isSubmitting}
          autoComplete="off"
        />

        <div className="flex gap-3">
          <TextField
            className="min-w-0 flex-1"
            control={form.control}
            name="document"
            label="Número de documento"
            placeholder="Ej. 12345678"
            icon={FingerprintPattern}
            disabled={isSubmitting}
            autoComplete="off"
          />
          <TextField
            className="min-w-0 flex-1"
            control={form.control}
            name="cellphone"
            label="Número de celular"
            placeholder="Ej. 3001234567"
            icon={Smartphone}
            disabled={isSubmitting}
            autoComplete="off"
          />
        </div>

        <TextField
          control={form.control}
          name="email"
          label="Correo"
          placeholder="Ej. ana@correo.com"
          icon={Mail}
          disabled={isSubmitting}
          autoComplete="off"
        />

        <div className="flex gap-3">
          <TextField
            className="min-w-0 flex-1"
            control={form.control}
            name="city"
            label="Ciudad"
            placeholder="Ej. Medellín"
            icon={MapPin}
            disabled={isSubmitting}
            autoComplete="off"
          />
          <TextField
            className="min-w-0 flex-1"
            control={form.control}
            name="howMeetUs"
            label="Cómo nos conoció"
            placeholder="Ej. Instagram"
            disabled={isSubmitting}
            autoComplete="off"
          />
        </div>

        <RadioGroupField
          control={form.control}
          name="gender"
          label="Género"
          options={GENDER_OPTIONS}
          orientation="horizontal"
          disabled={isSubmitting}
        />

        <SwitchField
          control={form.control}
          name="canRemarketing"
          label="Acepta remarketing"
          description="Permite contactar al cliente con ofertas y seguimiento."
          disabled={isSubmitting}
        />

        <FormDialogFooter
          onCancel={onCancel}
          isSubmitting={isSubmitting}
          submitLabel="Crear cliente"
          submittingLabel="Creando…"
        />
      </form>
    </Form>
  );
}
