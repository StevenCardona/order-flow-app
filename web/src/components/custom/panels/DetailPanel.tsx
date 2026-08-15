import * as React from 'react';

import { Sheet, SheetContent } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const SIZE_CLASS = {
  md: 'sm:max-w-md',
  xl: 'data-[side=right]:w-full data-[side=right]:sm:w-[50vw] data-[side=right]:sm:max-w-[50vw]',
} as const;

type DetailPanelProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
  showCloseButton?: boolean;
  size?: keyof typeof SIZE_CLASS;
};

function DetailPanelRoot({
  open,
  onOpenChange,
  children,
  className,
  showCloseButton = true,
  size = 'md',
}: DetailPanelProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={showCloseButton}
        className={cn('flex w-full flex-col gap-0 p-0', SIZE_CLASS[size], className)}
      >
        {children}
      </SheetContent>
    </Sheet>
  );
}

function DetailPanelHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="detail-panel-header"
      className={cn('flex shrink-0 flex-col gap-1 border-b px-4 py-4 pr-12', className)}
      {...props}
    />
  );
}

function DetailPanelBody({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="detail-panel-body"
      className={cn('min-h-0 flex-1 overflow-y-auto px-4 py-4', className)}
      {...props}
    />
  );
}

function DetailPanelFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="detail-panel-footer"
      className={cn('mt-auto flex shrink-0 flex-col gap-2 border-t px-4 py-4', className)}
      {...props}
    />
  );
}

export const DetailPanel = Object.assign(DetailPanelRoot, {
  Header: DetailPanelHeader,
  Body: DetailPanelBody,
  Footer: DetailPanelFooter,
});
