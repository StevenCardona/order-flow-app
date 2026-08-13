import type { Role } from '@/modules/auth/roles/types/Roles';
import { TableSkeleton } from './TableSkeleton';
import { TableCell, TableRow } from '@/components/ui/table';

export interface RenderTableRowProps<T> {
  error: Error | null;
  data: T[];
  columnCount: number;
  emptyMessage: string;
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
  children: React.ReactElement[];
}

export default function RenderTableRow<T>({
  error,
  data,
  columnCount,
  emptyMessage,
  isError,
  isLoading,
  isSuccess,
  children,
}: RenderTableRowProps<T>) {
  if (isError && error) {
    return (
      <TableRow>
        <TableCell colSpan={columnCount} className="py-10 text-center text-destructive" role="alert">
          {error.message}
        </TableCell>
      </TableRow>
    );
  }

  if (isLoading) {
    return <TableSkeleton columnCount={columnCount} />;
  }

  if (!isLoading && isSuccess && data?.length === 0) {
    return (
      <TableRow>
        <TableCell colSpan={columnCount} className="py-10 text-center text-muted-foreground">
          {emptyMessage}
        </TableCell>
      </TableRow>
    );
  }

  return children;
}
