import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import type { ReactNode } from 'react';

export type TableFilterItem = {
  id: string;
  content: ReactNode;
};

interface TableFiltersBarProps {
  filters: TableFilterItem[];
  onReset: () => void;
  resetLabel?: string;
}

export default function TableFiltersBar({
  filters,
  onReset,
  resetLabel = 'Restablecer',
}: TableFiltersBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {filters.map((filter) => (
        <div key={filter.id} className="flex items-center gap-2">
          {filter.content}
        </div>
      ))}

      <Button type="button" variant="outline" size="sm" onClick={onReset} title={resetLabel}>
        <RotateCcw />
        {resetLabel}
      </Button>
    </div>
  );
}
