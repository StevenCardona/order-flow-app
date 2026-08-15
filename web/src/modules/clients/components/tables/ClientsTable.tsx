import { ActiveStatusBadge } from '@/components/custom/presentation/active-badge';
import { PaginatedTable, SortableTableHead, type TableFilterItem } from '@/components/table-paginated';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import { ListOrdered, PencilSparkles } from 'lucide-react';
import { parseAsBoolean, parseAsString, parseAsStringLiteral, useQueryState } from 'nuqs';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePaginatedClients } from '../../hooks/usePaginatedClients';
import { CLIENT_GENDER_LABEL, CLIENT_GENDERS, type ClientGender } from '../../types/Clients';
import type { ClientsListFilters } from '../../types/ClientPaginated';

interface ClientsTableProps {
  handleSelectClientId: (id: string) => void;
  handleViewClientOrders: (id: string) => void;
}

export default function ClientsTable({ handleSelectClientId, handleViewClientOrders }: ClientsTableProps) {
  const { params, setPage, setPageSize, setSearchTerm, setSort, reset } = usePaginationQueryState({
    defaultOrderBy: 'fullName',
    defaultOrder: 'asc',
  });

  const [isActive, setIsActive] = useQueryState(
    'isActive',
    parseAsBoolean.withOptions({ clearOnDefault: false }),
  );
  const [canRemarketing, setCanRemarketing] = useQueryState('canRemarketing', parseAsBoolean);
  const [gender, setGender] = useQueryState('gender', parseAsStringLiteral(CLIENT_GENDERS));
  const [city, setCity] = useQueryState('city', parseAsString);
  const [isActiveSynced, setIsActiveSynced] = useState(false);

  useEffect(() => {
    if (isActiveSynced) return;

    if (isActive === null) {
      void setIsActive(true, { history: 'replace' }).finally(() => setIsActiveSynced(true));
      return;
    }

    setIsActiveSynced(true);
  }, [isActive, isActiveSynced, setIsActive]);

  const filters = useMemo<ClientsListFilters | undefined>(() => {
    const next: ClientsListFilters = {};

    if (!isActiveSynced || isActive === true) {
      next.isActive = true;
    }

    if (canRemarketing === true) {
      next.canRemarketing = true;
    }

    if (gender) {
      next.gender = gender;
    }

    if (city?.trim()) {
      next.city = city.trim();
    }

    return Object.keys(next).length > 0 ? next : undefined;
  }, [canRemarketing, city, gender, isActive, isActiveSynced]);

  const queryParams = useMemo(
    () => ({
      ...params,
      filters,
    }),
    [params, filters],
  );

  const { data, isLoading, isError, isSuccess, error, isFetching } = usePaginatedClients(queryParams);

  const clients = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 0;
  const page = data?.page ?? params.page;
  const pageSize = data?.pageSize ?? params.pageSize;

  const handleReset = useCallback(() => {
    reset();
    void setIsActive(true, { history: 'replace' });
    void setCanRemarketing(null, { history: 'replace' });
    void setGender(null, { history: 'replace' });
    void setCity(null, { history: 'replace' });
  }, [reset, setCanRemarketing, setCity, setGender, setIsActive]);

  const handleToggleAllClients = useCallback(
    (checked: boolean) => {
      void setIsActive(checked ? null : true);
      setPage(1);
    },
    [setIsActive, setPage],
  );

  const filterItems: TableFilterItem[] = [
    {
      id: 'all-clients',
      content: (
        <>
          <Switch
            id="all-clients"
            checked={isActiveSynced && isActive !== true}
            onCheckedChange={handleToggleAllClients}
          />
          <Label htmlFor="all-clients">Todos los clientes</Label>
        </>
      ),
    },
    {
      id: 'remarketing',
      content: (
        <>
          <Switch
            id="remarketing"
            checked={canRemarketing === true}
            onCheckedChange={(checked) => {
              void setCanRemarketing(checked ? true : null);
              setPage(1);
            }}
          />
          <Label htmlFor="remarketing">Remarketing</Label>
        </>
      ),
    },
    {
      id: 'gender',
      content: (
        <Select
          value={gender ?? 'all'}
          onValueChange={(value) => {
            void setGender(value && value !== 'all' ? (value as ClientGender) : null);
            setPage(1);
          }}
        >
          <SelectTrigger size="sm" className="min-w-40" aria-label="Filtrar por género">
            <SelectValue>{gender ? CLIENT_GENDER_LABEL[gender] : 'Todos los géneros'}</SelectValue>
          </SelectTrigger>
          <SelectContent align="start" alignItemWithTrigger={false}>
            <SelectItem value="all">Todos los géneros</SelectItem>
            {CLIENT_GENDERS.map((value) => (
              <SelectItem key={value} value={value}>
                {CLIENT_GENDER_LABEL[value]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ),
    },
    {
      id: 'city',
      content: (
        <Input
          className="h-8 min-w-36"
          placeholder="Ciudad"
          aria-label="Filtrar por ciudad"
          value={city ?? ''}
          onChange={(event) => {
            const value = event.target.value;
            void setCity(value.trim() ? value : null);
            setPage(1);
          }}
        />
      ),
    },
  ];

  const columns = [
    <SortableTableHead
      key="fullName"
      label="Nombre"
      field="fullName"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <TableHead key="document">Documento</TableHead>,
    <TableHead key="cellphone">Celular</TableHead>,
    <SortableTableHead
      key="gender"
      label="Género"
      field="gender"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <SortableTableHead
      key="city"
      label="Ciudad"
      field="city"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <TableHead key="howMeetUs">Cómo nos conoció</TableHead>,
    <SortableTableHead
      key="isActive"
      label="Estado"
      field="isActive"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <TableHead key="canRemarketing">Remarketing</TableHead>,
    <TableHead key="acciones">Acciones</TableHead>,
  ];

  return (
    <PaginatedTable
      columns={columns}
      data={clients}
      emptyMessage="Crea tu primer cliente"
      error={error}
      isLoading={isLoading || (isFetching && clients.length === 0)}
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
      searchPlaceholder="Buscar por nombre, documento o correo…"
    >
      {clients.map((client) => (
        <TableRow key={client.id}>
          <TableCell>
            <div className="grid min-w-0 leading-tight">
              <span className="truncate font-medium">{client.fullName}</span>
              <span className="truncate text-xs text-muted-foreground">{client.email ?? '—'}</span>
            </div>
          </TableCell>
          <TableCell>
            <span className="text-sm">{client.document ?? '—'}</span>
          </TableCell>
          <TableCell>
            <span className="text-sm">{client.cellphone ?? '—'}</span>
          </TableCell>
          <TableCell>
            {client.gender ? (
              <Badge variant="secondary">{CLIENT_GENDER_LABEL[client.gender]}</Badge>
            ) : (
              <span className="text-sm">—</span>
            )}
          </TableCell>
          <TableCell>
            <span className="text-sm">{client.city ?? '—'}</span>
          </TableCell>
          <TableCell>
            <span className="truncate text-sm">{client.howMeetUs ?? '—'}</span>
          </TableCell>
          <TableCell>
            <ActiveStatusBadge isActive={client.isActive} activeLabel="Activo" inactiveLabel="Inactivo" />
          </TableCell>
          <TableCell>
            <Badge
              variant="secondary"
              className={
                client.canRemarketing
                  ? 'border-transparent bg-emerald-500/10 text-emerald-700'
                  : 'border-transparent bg-destructive/10 text-destructive'
              }
            >
              {client.canRemarketing ? 'Sí' : 'No'}
            </Badge>
          </TableCell>
          <TableCell>
            <div className="flex items-center gap-1">
              <Button
                title="Editar cliente"
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={() => handleSelectClientId(client.id)}
              >
                <PencilSparkles />
              </Button>
              <Button
                title="Ver pedidos"
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={() => handleViewClientOrders(client.id)}
              >
                <ListOrdered />
              </Button>
            </div>
          </TableCell>
        </TableRow>
      ))}
    </PaginatedTable>
  );
}
