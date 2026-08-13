import { CheckCircle2, XCircle } from 'lucide-react';

import { Badge } from '@/components/ui/badge';

type ActiveStatusBadgeProps = {
  isActive: boolean;
  activeLabel?: string;
  inactiveLabel?: string;
  className?: string;
};

export function ActiveStatusBadge({
  isActive,
  activeLabel = 'Activo',
  inactiveLabel = 'Inactivo',
  className,
}: ActiveStatusBadgeProps) {
  return (
    <Badge variant={isActive ? 'default' : 'destructive'} className={className}>
      {isActive ? <CheckCircle2 /> : <XCircle />}
      {isActive ? activeLabel : inactiveLabel}
    </Badge>
  );
}
