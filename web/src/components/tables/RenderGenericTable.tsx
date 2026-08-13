import { Table, TableBody, TableHeader, TableRow } from '@/components/ui/table';
import RenderTableRow from './RenderTableRow';

interface RenderGenericTableProps<T> {
  columns: React.JSX.Element[];
  error: Error | null;
  data: T[];
  emptyMessage: string;
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
  children: React.ReactElement[];
}

export default function RenderGenericTable<T>({
  columns,
  data,
  emptyMessage,
  error,
  isError,
  isLoading,
  isSuccess,
  children,
}: RenderGenericTableProps<T>) {
  return (
    <Table>
      <TableHeader>
        <TableRow>{columns}</TableRow>
      </TableHeader>

      <TableBody>
        <RenderTableRow
          error={error}
          data={data}
          columnCount={columns.length}
          emptyMessage={emptyMessage}
          isLoading={isLoading}
          isError={isError}
          isSuccess={isSuccess}
        >
          {children}
        </RenderTableRow>
      </TableBody>
    </Table>
  );
}
