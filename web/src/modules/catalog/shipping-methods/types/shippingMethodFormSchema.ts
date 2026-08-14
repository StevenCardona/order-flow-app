import { z } from 'zod';

const optionalText = z.string().trim().max(500, 'Máximo 500 caracteres').optional();

const priceSchema = z
  .string()
  .trim()
  .min(1, 'El precio es obligatorio')
  .refine((value) => !Number.isNaN(Number(value)) && Number(value) >= 0, 'El precio debe ser un número válido');

export const createShippingMethodFormSchema = z.object({
  shippingCompany: z.string().trim().min(1, 'La compañía es obligatoria').max(100, 'Máximo 100 caracteres'),
  name: z.string().trim().min(1, 'El nombre es obligatorio').max(100, 'Máximo 100 caracteres'),
  description: optionalText,
  estimatedTime: z.string().trim().max(100, 'Máximo 100 caracteres').optional(),
  price: priceSchema,
  notes: optionalText,
});

export const updateShippingMethodFormSchema = z.object({
  name: z.string().trim().min(1, 'El nombre es obligatorio').max(100, 'Máximo 100 caracteres'),
  description: optionalText,
  estimatedTime: z.string().trim().max(100, 'Máximo 100 caracteres').optional(),
  price: priceSchema,
  notes: optionalText,
  isActive: z.boolean(),
});

export type CreateShippingMethodFormValues = z.infer<typeof createShippingMethodFormSchema>;
export type UpdateShippingMethodFormValues = z.infer<typeof updateShippingMethodFormSchema>;
