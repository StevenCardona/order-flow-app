import { ImageUp, Link } from 'lucide-react';
import type { FieldPath, FieldValues } from 'react-hook-form';

import { TextField } from '@/components/fields';
import type { FieldWithPlaceholderProps } from '@/components/fields/types';
import { ENABLE_CATEGORY_IMAGE_UPLOAD } from '../../constants/categoryImage';
import { uploadLocalImage } from '../../services/categoryImage.service';

type CategoryImageFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = FieldWithPlaceholderProps<TFieldValues, TName> & {
  showPreview?: boolean;
  previewUrl?: string | null;
};

export default function CategoryImageField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  description,
  disabled,
  className,
  placeholder = 'https://…',
  showPreview = false,
  previewUrl,
}: CategoryImageFieldProps<TFieldValues, TName>) {
  return (
    <div className={className}>
      {ENABLE_CATEGORY_IMAGE_UPLOAD ? (
        <CategoryImageDropzone disabled={disabled} />
      ) : (
        <TextField
          control={control}
          name={name}
          label={label}
          description={description ?? 'Pega la URL de la imagen. La carga de archivos estará disponible más adelante.'}
          disabled={disabled}
          placeholder={placeholder}
          type="url"
          icon={Link}
        />
      )}

      {showPreview && previewUrl ? (
        <div className="mt-3 overflow-hidden rounded-lg border border-border">
          <img src={previewUrl} alt="Imagen de la categoría" className="max-h-40 w-full object-cover" />
        </div>
      ) : null}
    </div>
  );
}

function CategoryImageDropzone({ disabled }: { disabled?: boolean }) {
  return (
    <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
      <ImageUp className="size-6" />
      <span>Arrastra una imagen o haz clic para cargarla</span>
      <input
        type="file"
        accept="image/*"
        className="sr-only"
        disabled={disabled}
        onChange={async (event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          await uploadLocalImage(file);
        }}
      />
    </label>
  );
}
