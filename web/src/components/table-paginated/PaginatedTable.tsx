import RenderGenericTable from '@/components/tables/RenderGenericTable';
import TableFiltersBar, { type TableFilterItem } from './TableFiltersBar';
import TablePageSizeSelect from './TablePageSizeSelect';
import TablePagination from './TablePagination';
import TableResultsCount from './TableResultsCount';
import TableSearch from './TableSearch';

interface PaginatedTableProps<T> {
  columns: React.JSX.Element[];
  data: T[];
  emptyMessage: string;
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
  error: Error | null;
  children: React.ReactElement[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  searchTerm: string;
  onSearchTermChange: (searchTerm: string) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  filters?: TableFilterItem[];
  onResetFilters?: () => void;
  searchPlaceholder?: string;
}

export default function PaginatedTable<T>({
  columns,
  data,
  emptyMessage,
  isLoading,
  isError,
  isSuccess,
  error,
  children,
  page,
  pageSize,
  total,
  totalPages,
  searchTerm,
  onSearchTermChange,
  onPageChange,
  onPageSizeChange,
  filters = [],
  onResetFilters,
  searchPlaceholder,
}: PaginatedTableProps<T>) {
  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {onResetFilters ? (
          <TableFiltersBar filters={filters} onReset={onResetFilters} />
        ) : (
          <div />
        )}
        <TableSearch
          value={searchTerm}
          onChange={onSearchTermChange}
          placeholder={searchPlaceholder}
        />
      </div>

      <RenderGenericTable
        columns={columns}
        data={data}
        emptyMessage={emptyMessage}
        error={error}
        isLoading={isLoading}
        isError={isError}
        isSuccess={isSuccess}
      >
        {children}
      </RenderGenericTable>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <TableResultsCount page={page} pageSize={pageSize} total={total} />
        <div className="flex flex-wrap items-center justify-end gap-3">
          <TablePageSizeSelect pageSize={pageSize} onPageSizeChange={onPageSizeChange} />
          <TablePagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
        </div>
      </div>
    </div>
  );
}
