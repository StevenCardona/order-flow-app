import { ActiveStatusBadge } from '@/components/custom/presentation/active-badge';
import { PaginatedTable, SortableTableHead, type TableFilterItem } from '@/components/table-paginated';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { TableCell, TableHead, TableRow } from '@/components/ui/table';
import { usePaginationQueryState } from '@/lib/pagination';
import { PencilSparkles } from 'lucide-react';
import { parseAsBoolean, parseAsString, useQueryState } from 'nuqs';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { SHIPPING_COMPANIES } from '../../constants/shippingCompanies';
import { usePaginatedShippingMethods } from '../../hooks/usePaginatedShippingMethods';
import type { ShippingMethodsListFilters } from '../../types/ShippingMethodPaginated';
import { formatCop } from '../../utils/formatCop';
import ShippingCompanyMark from '../ShippingCompanyMark';

interface ShippingMethodsTableProps {
  handleSelectShippingMethodId: (id: string) => void;
}

export default function ShippingMethodsTable({ handleSelectShippingMethodId }: ShippingMethodsTableProps) {
  const { params, setPage, setPageSize, setSearchTerm, setSort, reset } = usePaginationQueryState({
    defaultOrderBy: 'shippingCompany',
    defaultOrder: 'asc',
  });

  const [isActive, setIsActive] = useQueryState(
    'isActive',
    parseAsBoolean.withOptions({ clearOnDefault: false }),
  );
  const [shippingCompany, setShippingCompany] = useQueryState('shippingCompany', parseAsString);
  const [isActiveSynced, setIsActiveSynced] = useState(false);

  useEffect(() => {
    if (isActiveSynced) return;

    if (isActive === null) {
      void setIsActive(true, { history: 'replace' }).finally(() => setIsActiveSynced(true));
      return;
    }

    setIsActiveSynced(true);
  }, [isActive, isActiveSynced, setIsActive]);

  const filters = useMemo<ShippingMethodsListFilters | undefined>(() => {
    const next: ShippingMethodsListFilters = {};

    if (!isActiveSynced || isActive === true) {
      next.isActive = true;
    }

    if (shippingCompany) {
      next.shippingCompany = shippingCompany;
    }

    return Object.keys(next).length > 0 ? next : undefined;
  }, [isActive, isActiveSynced, shippingCompany]);

  const queryParams = useMemo(
    () => ({
      ...params,
      filters,
    }),
    [params, filters],
  );

  const { data, isLoading, isError, isSuccess, error, isFetching } = usePaginatedShippingMethods(queryParams);

  const methods = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 0;
  const page = data?.page ?? params.page;
  const pageSize = data?.pageSize ?? params.pageSize;

  const handleReset = useCallback(() => {
    reset();
    void setIsActive(true, { history: 'replace' });
    void setShippingCompany(null, { history: 'replace' });
  }, [reset, setIsActive, setShippingCompany]);

  const handleToggleAllMethods = useCallback(
    (checked: boolean) => {
      void setIsActive(checked ? null : true);
      setPage(1);
    },
    [setIsActive, setPage],
  );

  const filterItems: TableFilterItem[] = [
    {
      id: 'all-methods',
      content: (
        <>
          <Switch
            id="all-methods"
            checked={isActiveSynced && isActive !== true}
            onCheckedChange={handleToggleAllMethods}
          />
          <Label htmlFor="all-methods">Todos los métodos</Label>
        </>
      ),
    },
    {
      id: 'shipping-company',
      content: (
        <Select
          value={shippingCompany ?? 'all'}
          onValueChange={(value) => {
            void setShippingCompany(value && value !== 'all' ? String(value) : null);
            setPage(1);
          }}
        >
          <SelectTrigger size="sm" className="min-w-44" aria-label="Filtrar por compañía">
            <SelectValue>{shippingCompany ?? 'Todas las compañías'}</SelectValue>
          </SelectTrigger>
          <SelectContent align="start" alignItemWithTrigger={false}>
            <SelectItem value="all">Todas las compañías</SelectItem>
            {SHIPPING_COMPANIES.map((company) => (
              <SelectItem key={company.id} value={company.name}>
                {company.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ),
    },
  ];

  const columns = [
    <SortableTableHead
      key="shippingCompany"
      label="Compañía"
      field="shippingCompany"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <TableHead key="name">Método</TableHead>,
    <TableHead key="estimatedTime">Tiempo</TableHead>,
    <SortableTableHead
      key="price"
      label="Precio"
      field="price"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <SortableTableHead
      key="isActive"
      label="Estado"
      field="isActive"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <TableHead key="acciones">Acciones</TableHead>,
  ];

  return (
    <PaginatedTable
      columns={columns}
      data={methods}
      emptyMessage="Crea tu primer método de envío"
      error={error}
      isLoading={isLoading || (isFetching && methods.length === 0)}
      isError={isError}
      isSuccess={isSuccess}
      page={page}
      pageSize={pageSize}
      total={total}
      totalPages={totalPages}
      searchTerm={params.searchTerm ?? ''}
      onSearchTermChange={setSearchTerm}
      onPageChange={setPage}
      onPageSizeChange={setPageSize}
      filters={filterItems}
      onResetFilters={handleReset}
      searchPlaceholder="Buscar por nombre o descripción…"
    >
      {methods.map((method) => (
        <TableRow key={method.id}>
          <TableCell>
            <div className="flex min-w-0 items-center gap-2">
              <ShippingCompanyMark companyName={method.shippingCompany} />
              <span className="truncate font-medium">{method.shippingCompany ?? 'Sin compañía'}</span>
            </div>
          </TableCell>

          <TableCell>
            <div className="grid min-w-0 leading-tight">
              <span className="truncate font-medium">{method.name}</span>
              {method.description ? (
                <span className="truncate text-xs text-muted-foreground">{method.description}</span>
              ) : null}
            </div>
          </TableCell>

          <TableCell>
            <span className="text-sm">{method.estimatedTime ?? '—'}</span>
          </TableCell>

          <TableCell>
            <span className="text-sm tabular-nums">{formatCop(method.price)}</span>
          </TableCell>

          <TableCell>
            <ActiveStatusBadge isActive={method.isActive} activeLabel="Activo" inactiveLabel="Inactivo" />
          </TableCell>

          <TableCell>
            <Button
              title="Editar método de envío"
              variant="ghost"
              size="icon-sm"
              className="cursor-pointer"
              onClick={() => handleSelectShippingMethodId(method.id)}
            >
              <PencilSparkles />
            </Button>
          </TableCell>
        </TableRow>
      ))}
    </PaginatedTable>
  );
}
