import { z } from 'zod';

const optionalText = z.string().trim().max(500, 'Máximo 500 caracteres').optional();

const optionalHexColor = z
  .string()
  .trim()
  .refine((value) => value === '' || /^#([0-9A-Fa-f]{6})$/.test(value), {
    message: 'Usa un color hexadecimal de 6 dígitos, por ejemplo #6F4E37',
  })
  .optional();

const optionalUrl = z
  .string()
  .trim()
  .refine((value) => value === '' || /^https?:\/\/.+/i.test(value), {
    message: 'Ingresa una URL válida que empiece por http:// o https://',
  })
  .optional();

export const createCategoryFormSchema = z.object({
  name: z.string().trim().min(1, 'El nombre es obligatorio').max(100, 'Máximo 100 caracteres'),
  description: optionalText,
  color: optionalHexColor,
  icon: z.string().trim().max(100, 'Máximo 100 caracteres').optional(),
  imageUrl: optionalUrl,
});

export const updateCategoryFormSchema = createCategoryFormSchema.extend({
  isActive: z.boolean(),
});

export type CreateCategoryFormValues = z.infer<typeof createCategoryFormSchema>;
export type UpdateCategoryFormValues = z.infer<typeof updateCategoryFormSchema>;
