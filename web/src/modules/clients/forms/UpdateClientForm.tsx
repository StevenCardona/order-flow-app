import { zodResolver } from '@hookform/resolvers/zod';
import { FingerprintPattern, Mail, MapPin, Smartphone, User } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { RadioGroupField, SwitchField, TextField } from '@/components/fields';
import { FormDialogFooter } from '@/components/form-dialog';
import { Form } from '@/components/ui/form';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { CLIENT_GENDER_LABEL, CLIENT_GENDERS, type Client } from '../types/Clients';
import { updateClientFormSchema, type UpdateClientFormValues } from '../types/clientFormSchema';

const GENDER_OPTIONS = [
  { value: '', label: 'Sin especificar' },
  ...CLIENT_GENDERS.map((value) => ({ value, label: CLIENT_GENDER_LABEL[value] })),
];

export type UpdateClientFormProps = {
  client: Client;
  onSubmit: (values: UpdateClientFormValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
};

export default function UpdateClientForm({
  client,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: UpdateClientFormProps) {
  const form = useForm<UpdateClientFormValues>({
    resolver: zodResolver(updateClientFormSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: client.fullName,
      document: client.document ?? '',
      cellphone: client.cellphone ?? '',
      email: client.email ?? '',
      city: client.city ?? '',
      howMeetUs: client.howMeetUs ?? '',
      gender: client.gender ?? '',
      canRemarketing: client.canRemarketing,
      isActive: client.isActive,
    },
  });

  useEffect(() => {
    form.reset({
      fullName: client.fullName,
      document: client.document ?? '',
      cellphone: client.cellphone ?? '',
      email: client.email ?? '',
      city: client.city ?? '',
      howMeetUs: client.howMeetUs ?? '',
      gender: client.gender ?? '',
      canRemarketing: client.canRemarketing,
      isActive: client.isActive,
    });
  }, [client, form]);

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
          <div className="grid min-w-0 flex-1 gap-2">
            <Label>Número de documento</Label>
            <InputGroup>
              <InputGroupAddon>
                <FingerprintPattern />
              </InputGroupAddon>
              <InputGroupInput value={client.document ?? '—'} disabled />
            </InputGroup>
          </div>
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

        <SwitchField
          control={form.control}
          name="isActive"
          label="Cliente activo"
          description="Los clientes inactivos no aparecen al crear pedidos."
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
