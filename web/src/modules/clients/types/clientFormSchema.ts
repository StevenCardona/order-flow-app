import { z } from 'zod';
import { CLIENT_GENDERS } from './Clients';

const optionalText = z.string().trim().max(255, 'Máximo 255 caracteres').optional();

const genderSchema = z.union([z.enum(CLIENT_GENDERS), z.literal('')]).optional();

export const createClientFormSchema = z.object({
  fullName: z.string().trim().min(1, 'El nombre es obligatorio').max(150, 'Máximo 150 caracteres'),
  document: z.string().trim().max(50, 'Máximo 50 caracteres').optional(),
  cellphone: z.string().trim().max(20, 'Máximo 20 caracteres').optional(),
  email: z.union([z.literal(''), z.email('Correo inválido')]).optional(),
  city: optionalText,
  howMeetUs: optionalText,
  gender: genderSchema,
  canRemarketing: z.boolean(),
});

export const updateClientFormSchema = createClientFormSchema.extend({
  isActive: z.boolean(),
});

export type CreateClientFormValues = z.infer<typeof createClientFormSchema>;
export type UpdateClientFormValues = z.infer<typeof updateClientFormSchema>;
