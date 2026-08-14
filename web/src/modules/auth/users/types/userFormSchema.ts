import { z } from 'zod';

const optionalPhone = z.string().trim().max(20, 'Máximo 20 caracteres').optional();

export const createUserFormSchema = z.object({
  username: z.string().trim().min(1, 'El nombre es obligatorio').max(50, 'Máximo 50 caracteres'),
  email: z.email().trim().min(1, 'El email es obligatorio').max(255, 'Máximo 255 caracteres'),
  document: z.string().trim().min(1, 'El documento es obligatorio').max(50, 'Máximo 50 caracteres'),
  fullName: z.string().trim().min(1, 'El nombre es obligatorio').max(150, 'Máximo 150 caracteres'),
  cellphone: optionalPhone,
  roleId: z.uuid({ error: 'El rol es obligatorio' }),
});

export const updateUserFormSchema = z.object({
  fullName: z.string().trim().min(1, 'El nombre es obligatorio').max(150, 'Máximo 150 caracteres'),
  cellphone: optionalPhone,
  roleId: z.uuid({ error: 'El rol es obligatorio' }),
  isActive: z.boolean(),
  mustChangePassword: z.boolean(),
});

export type CreateUserFormValues = z.infer<typeof createUserFormSchema>;
export type UpdateUserFormValues = z.infer<typeof updateUserFormSchema>;
