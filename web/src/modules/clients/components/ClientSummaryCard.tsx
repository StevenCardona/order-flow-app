import type { ReactNode } from 'react';
import { IdCard, MapPin, Phone, User } from 'lucide-react';

import { cn } from '@/lib/utils';

export type ClientSummaryCardProps = {
  fullName: string | null;
  document: string | null;
  cellphone: string | null;
  city: string | null;
  email: string | null;
  className?: string;
  actions?: ReactNode;
};

function SummaryField({
  icon: Icon,
  label,
  value,
  emphasize,
  children,
}: {
  icon: typeof User;
  label?: string;
  value?: string | null;
  emphasize?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="flex min-w-0 items-start gap-2 text-left">
      <Icon className="text-muted-foreground mt-0.5 size-4 shrink-0" />
      <div className="min-w-0 space-y-0.5">
        {label ? <p className="text-muted-foreground text-xs">{label}</p> : null}
        {value != null ? (
          <p className={cn('truncate text-sm', emphasize && 'font-medium')}>{value || '—'}</p>
        ) : null}
        {children}
      </div>
    </div>
  );
}

export default function ClientSummaryCard({
  fullName,
  document,
  cellphone,
  city,
  email,
  className,
  actions,
}: ClientSummaryCardProps) {
  return (
    <div className={cn('flex items-start gap-3 rounded-lg border p-3 text-sm', className)}>
      <div className="grid min-w-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-4">
        <SummaryField icon={User} value={fullName ?? '—'} emphasize>
          <p className="text-muted-foreground truncate text-xs">{email || '—'}</p>
        </SummaryField>
        <SummaryField icon={IdCard} label="Número de documento" value={document ?? '—'} />
        <SummaryField icon={Phone} label="Número de celular" value={cellphone ?? '—'} />
        <SummaryField icon={MapPin} label="Ciudad" value={city ?? '—'} />
      </div>
      {actions}
    </div>
  );
}
