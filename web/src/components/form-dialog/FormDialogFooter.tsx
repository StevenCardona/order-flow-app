import { Loader2 } from 'lucide-react';
import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { DialogFooter } from '@/components/ui/dialog';

export type FormDialogFooterProps = {
  onCancel: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
  submittingLabel?: string;
  cancelLabel?: string;
  submitDisabled?: boolean;
  formId?: string;
  children?: ReactNode;
};

export function FormDialogFooter({
  onCancel,
  isSubmitting = false,
  submitLabel = 'Guardar',
  submittingLabel = 'Guardando…',
  cancelLabel = 'Cancelar',
  submitDisabled = false,
  formId,
  children,
}: FormDialogFooterProps) {
  return (
    <DialogFooter className="sticky bottom-0 mt-4">
      {children}
      <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
        {cancelLabel}
      </Button>
      <Button type="submit" form={formId} disabled={isSubmitting || submitDisabled}>
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" />
            {submittingLabel}
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </DialogFooter>
  );
}
