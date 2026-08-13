import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PAGE_SIZE_OPTIONS } from '@/lib/pagination';

interface TablePageSizeSelectProps {
  pageSize: number;
  onPageSizeChange: (pageSize: number) => void;
  options?: readonly number[];
}

export default function TablePageSizeSelect({
  pageSize,
  onPageSizeChange,
  options = PAGE_SIZE_OPTIONS,
}: TablePageSizeSelectProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground whitespace-nowrap">Por página</span>
      <Select
        value={String(pageSize)}
        onValueChange={(value) => {
          if (value != null) onPageSizeChange(Number(value));
        }}
      >
        <SelectTrigger size="sm" aria-label="Resultados por página">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((size) => (
            <SelectItem key={size} value={String(size)}>
              {size}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
