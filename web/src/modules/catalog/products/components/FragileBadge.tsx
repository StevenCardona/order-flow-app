import { Package } from 'lucide-react';

import { Badge } from '@/components/ui/badge';

type FragileBadgeProps = {
  className?: string;
};

export default function FragileBadge({ className }: FragileBadgeProps) {
  return (
    <Badge variant="outline" className={className}>
      <Package />
      Frágil
    </Badge>
  );
}
