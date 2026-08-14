import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const sizeClassName = {
  sm: 'sm:max-w-sm',
  md: 'sm:max-w-md',
  lg: 'sm:max-w-lg',
} as const;

export type FormDialogSize = keyof typeof sizeClassName;

export type FormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  icon?: LucideIcon;
  size?: FormDialogSize;
  isSubmitting?: boolean;
  children: ReactNode;
  className?: string;
};

export function FormDialog({
  open,
  onOpenChange,
  title,
  description,
  icon: Icon,
  size = 'md',
  isSubmitting = false,
  children,
  className,
}: FormDialogProps) {
  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && isSubmitting) {
      return;
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange} disablePointerDismissal={isSubmitting}>
      <DialogContent
        showCloseButton={!isSubmitting}
        className={cn(
          'flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden gap-0 p-0',
          sizeClassName[size],
          className,
        )}
      >
        <DialogHeader className="shrink-0 gap-3 border-b border-border/60 px-4 py-4 pr-12">
          <div className="flex items-start gap-3">
            {Icon ? (
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Icon className="size-4" />
              </div>
            ) : null}
            <div className="grid min-w-0 gap-1">
              <DialogTitle>{title}</DialogTitle>
              {description ? <DialogDescription>{description}</DialogDescription> : null}
            </div>
          </div>
        </DialogHeader>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">{children}</div>
      </DialogContent>
    </Dialog>
  );
}
