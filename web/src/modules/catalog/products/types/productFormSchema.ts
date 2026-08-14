import { z } from 'zod';

const optionalText = z.string().trim().max(2000, 'Máximo 2000 caracteres').optional();

const optionalUrl = z
  .string()
  .trim()
  .max(2000, 'Máximo 2000 caracteres')
  .refine((value) => value === '' || /^https?:\/\//i.test(value), 'Debe ser una URL válida')
  .optional();

const priceSchema = z
  .string()
  .trim()
  .min(1, 'El precio es obligatorio')
  .refine((value) => !Number.isNaN(Number(value)) && Number(value) >= 0, 'El precio debe ser un número válido');

const optionalMoney = z
  .string()
  .trim()
  .optional()
  .refine(
    (value) => !value || (!Number.isNaN(Number(value)) && Number(value) >= 0),
    'Debe ser un número válido',
  );

const optionalWeight = z
  .string()
  .trim()
  .optional()
  .refine(
    (value) => !value || (!Number.isNaN(Number(value)) && Number(value) >= 0),
    'El peso debe ser un número válido',
  );

const stockSchema = z
  .string()
  .trim()
  .optional()
  .refine(
    (value) => !value || (/^\d+$/.test(value) && Number(value) >= 0),
    'El stock debe ser un entero mayor o igual a 0',
  );

const productFields = {
  categoryId: z.string().trim().min(1, 'La categoría es obligatoria'),
  name: z.string().trim().min(1, 'El nombre es obligatorio').max(200, 'Máximo 200 caracteres'),
  description: optionalText,
  sku: z.string().trim().min(1, 'El SKU es obligatorio').max(50, 'Máximo 50 caracteres'),
  stock: stockSchema,
  price: priceSchema,
  comparedPrice: optionalMoney,
  weight: optionalWeight,
  isFragile: z.boolean(),
  imageUrl: optionalUrl,
};

function comparedPriceAtLeastPrice(data: { price: string; comparedPrice?: string }, ctx: z.RefinementCtx) {
  if (!data.comparedPrice) return;
  if (Number(data.comparedPrice) < Number(data.price)) {
    ctx.addIssue({
      code: 'custom',
      path: ['comparedPrice'],
      message: 'El precio de comparación debe ser mayor o igual al precio',
    });
  }
}

export const createProductFormSchema = z.object(productFields).superRefine(comparedPriceAtLeastPrice);

export const updateProductFormSchema = z
  .object({
    ...productFields,
    isActive: z.boolean(),
  })
  .superRefine(comparedPriceAtLeastPrice);

export type CreateProductFormValues = z.infer<typeof createProductFormSchema>;
export type UpdateProductFormValues = z.infer<typeof updateProductFormSchema>;
