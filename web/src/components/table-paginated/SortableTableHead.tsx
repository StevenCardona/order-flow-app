import { TableHead } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { SortDirection } from '@/lib/pagination';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';

interface SortableTableHeadProps {
  label: string;
  field: string;
  orderBy?: string;
  order?: SortDirection;
  onSortChange: (orderBy: string, order: SortDirection) => void;
  className?: string;
}

export default function SortableTableHead({
  label,
  field,
  orderBy,
  order,
  onSortChange,
  className,
}: SortableTableHeadProps) {
  const isActive = orderBy === field;

  const handleClick = () => {
    if (!isActive) {
      onSortChange(field, 'asc');
      return;
    }
    onSortChange(field, order === 'asc' ? 'desc' : 'asc');
  };

  return (
    <TableHead className={className}>
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          'inline-flex items-center gap-1.5 font-medium hover:text-foreground',
          isActive ? 'text-foreground' : 'text-muted-foreground',
        )}
      >
        {label}
        {isActive && order === 'asc' ? (
          <ArrowUp className="size-3.5" />
        ) : isActive && order === 'desc' ? (
          <ArrowDown className="size-3.5" />
        ) : (
          <ArrowUpDown className="size-3.5 opacity-50" />
        )}
      </button>
    </TableHead>
  );
}
