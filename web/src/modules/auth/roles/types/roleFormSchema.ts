import { z } from 'zod';

export const createRoleFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'El nombre es obligatorio')
    .max(50, 'Máximo 50 caracteres'),
  description: z.string().trim().max(500, 'Máximo 500 caracteres').optional(),
});

export const updateRoleFormSchema = createRoleFormSchema.extend({
  isActive: z.boolean(),
});

export type CreateRoleFormValues = z.infer<typeof createRoleFormSchema>;
export type UpdateRoleFormValues = z.infer<typeof updateRoleFormSchema>;
