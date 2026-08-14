import { zodResolver } from '@hookform/resolvers/zod';
import { Barcode, Image, Package } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { NumberField, SwitchField, TextareaField, TextField } from '@/components/fields';
import { FormDialogFooter } from '@/components/form-dialog';
import { Form } from '@/components/ui/form';
import ActiveCategoriesSelector from '@/modules/catalog/categories/components/selectors/ActiveCategoriesSelector';
import type { Product } from '../types/Products';
import {
  updateProductFormSchema,
  type UpdateProductFormValues,
} from '../types/productFormSchema';

export type UpdateProductFormProps = {
  product: Product;
  onSubmit: (values: UpdateProductFormValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
};

export default function UpdateProductForm({
  product,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: UpdateProductFormProps) {
  const form = useForm<UpdateProductFormValues>({
    resolver: zodResolver(updateProductFormSchema),
    mode: 'onTouched',
    defaultValues: {
      categoryId: product.categoryId,
      name: product.name,
      description: product.description ?? '',
      sku: product.sku,
      stock: String(product.stock),
      price: product.price,
      comparedPrice: product.comparedPrice ?? '',
      weight: product.weight ?? '',
      isFragile: product.isFragile,
      imageUrl: product.imageUrl ?? '',
      isActive: product.isActive,
    },
  });

  useEffect(() => {
    form.reset({
      categoryId: product.categoryId,
      name: product.name,
      description: product.description ?? '',
      sku: product.sku,
      stock: String(product.stock),
      price: product.price,
      comparedPrice: product.comparedPrice ?? '',
      weight: product.weight ?? '',
      isFragile: product.isFragile,
      imageUrl: product.imageUrl ?? '',
      isActive: product.isActive,
    });
  }, [form, product]);

  return (
    <Form {...form}>
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <ActiveCategoriesSelector
          control={form.control}
          name="categoryId"
          label="Categoría"
          placeholder="Buscar categoría…"
          disabled={isSubmitting}
          fallbackCategory={{
            id: product.category.id,
            name: product.category.name,
          }}
        />

        <TextField
          control={form.control}
          name="name"
          label="Nombre"
          placeholder="Ej. Vaso térmico 500 ml"
          icon={Package}
          disabled={isSubmitting}
          autoComplete="off"
        />

        <TextareaField
          control={form.control}
          name="description"
          label="Descripción"
          placeholder="Descripción del producto (opcional)"
          disabled={isSubmitting}
          rows={2}
        />

        <div className="flex gap-3">
          <TextField
            className="min-w-0 flex-1"
            control={form.control}
            name="sku"
            label="SKU"
            placeholder="Ej. VASO-500"
            icon={Barcode}
            disabled={isSubmitting}
            autoComplete="off"
          />

          <NumberField
            className="min-w-0 flex-1"
            control={form.control}
            name="stock"
            label="Stock"
            placeholder="0"
            min={0}
            step="1"
            disabled={isSubmitting}
          />
        </div>

        <div className="flex gap-3">
          <NumberField
            className="min-w-0 flex-1"
            control={form.control}
            name="price"
            label="Precio"
            placeholder="45000"
            min={0}
            step="1"
            disabled={isSubmitting}
          />

          <NumberField
            className="min-w-0 flex-1"
            control={form.control}
            name="comparedPrice"
            label="Precio de comparación"
            placeholder="Opcional"
            min={0}
            step="1"
            disabled={isSubmitting}
          />
        </div>

        <div className="flex gap-3">
          <NumberField
            className="min-w-0 flex-1"
            control={form.control}
            name="weight"
            label="Peso (kg)"
            placeholder="Opcional"
            min={0}
            step="0.001"
            disabled={isSubmitting}
          />

          <TextField
            className="min-w-0 flex-1"
            control={form.control}
            name="imageUrl"
            label="URL de imagen"
            placeholder="https://…"
            icon={Image}
            disabled={isSubmitting}
            autoComplete="off"
          />
        </div>

        <SwitchField
          control={form.control}
          name="isFragile"
          label="Producto frágil"
          description="Marca si el producto requiere manejo delicado."
          disabled={isSubmitting}
        />

        <SwitchField
          control={form.control}
          name="isActive"
          label="Producto activo"
          description="Los productos inactivos no se ofrecen al crear pedidos."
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
