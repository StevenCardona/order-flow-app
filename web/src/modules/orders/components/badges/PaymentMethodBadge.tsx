import { Banknote, Building2, CreditCard, Wallet, type LucideIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { PaymentMethod } from '../../types/Orders';

const PAYMENT_CONFIG: Record<PaymentMethod, { label: string; icon: LucideIcon }> = {
  cash: {
    label: 'Efectivo',
    icon: Banknote,
  },
  bank_transfer: {
    label: 'Transferencia',
    icon: Building2,
  },
  card: {
    label: 'Tarjeta',
    icon: CreditCard,
  },
  other: {
    label: 'Otro',
    icon: Wallet,
  },
};

type PaymentMethodBadgeProps = {
  paymentMethod: PaymentMethod;
  className?: string;
};

export function getPaymentMethodLabel(paymentMethod: PaymentMethod): string {
  return PAYMENT_CONFIG[paymentMethod].label;
}

export function getPaymentMethodConfig(paymentMethod: PaymentMethod) {
  return PAYMENT_CONFIG[paymentMethod];
}

export default function PaymentMethodBadge({ paymentMethod, className }: PaymentMethodBadgeProps) {
  const { label, icon: Icon } = PAYMENT_CONFIG[paymentMethod];

  return (
    <Badge variant="outline" className={cn('gap-1', className)}>
      <Icon className="size-3.5" />
      {label}
    </Badge>
  );
}
