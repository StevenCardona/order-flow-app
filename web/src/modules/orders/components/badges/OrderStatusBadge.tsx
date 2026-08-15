import { CircleCheck, CircleX, Clock, LoaderCircle, Truck, type LucideIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { OrderStatus } from '../../types/Orders';

const STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; icon: LucideIcon; className: string }
> = {
  pending: {
    label: 'Pendiente',
    icon: Clock,
    className: 'border-transparent bg-orange-500/10 text-orange-700',
  },
  processing: {
    label: 'Procesando',
    icon: LoaderCircle,
    className: 'border-transparent bg-blue-500/10 text-blue-700',
  },
  shipped: {
    label: 'Enviado',
    icon: Truck,
    className: 'border-transparent bg-violet-500/10 text-violet-700',
  },
  delivered: {
    label: 'Entregado',
    icon: CircleCheck,
    className: 'border-transparent bg-emerald-500/10 text-emerald-700',
  },
  cancelled: {
    label: 'Cancelado',
    icon: CircleX,
    className: 'border-transparent bg-muted text-muted-foreground',
  },
};

type OrderStatusBadgeProps = {
  status: OrderStatus;
  className?: string;
};

export function getOrderStatusLabel(status: OrderStatus): string {
  return STATUS_CONFIG[status].label;
}

export function getOrderStatusConfig(status: OrderStatus) {
  return STATUS_CONFIG[status];
}

export default function OrderStatusBadge({ status, className }: OrderStatusBadgeProps) {
  const { label, icon: Icon, className: tone } = STATUS_CONFIG[status];

  return (
    <Badge variant="outline" className={cn('gap-1', tone, className)}>
      <Icon className="size-3.5" />
      {label}
    </Badge>
  );
}
