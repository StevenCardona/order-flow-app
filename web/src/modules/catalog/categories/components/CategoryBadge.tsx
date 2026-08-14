import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import CategoryMark from './CategoryMark';

type CategoryBadgeProps = {
  name: string;
  icon?: string | null;
  color?: string | null;
  className?: string;
};

export default function CategoryBadge({ name, icon, color, className }: CategoryBadgeProps) {
  return (
    <Badge variant="outline" className={cn('h-auto gap-1.5 py-0.5 pl-0.5 pr-2', className)}>
      <CategoryMark icon={icon} color={color} size="sm" className="size-5 rounded-sm" />
      <span className="truncate">{name}</span>
    </Badge>
  );
}
