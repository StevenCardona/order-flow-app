import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useState } from 'react';

interface UpdateRoleModalProps {
  id: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UpdateRoleModal({ onOpenChange, open, id }: UpdateRoleModalProps) {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      // updateForm.reset();
      setErrorMessage(null);
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Actualizar Rol {id}</DialogTitle>
        </DialogHeader>

        {errorMessage ? (
          <p className="text-sm text-destructive" role="alert">
            {errorMessage}
          </p>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
