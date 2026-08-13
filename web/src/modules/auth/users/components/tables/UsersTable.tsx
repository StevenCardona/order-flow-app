import { ActiveStatusBadge } from '@/components/custom/presentation/active-badge';
import { PaginatedTable, SortableTableHead, type TableFilterItem } from '@/components/table-paginated';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { TableCell, TableHead, TableRow } from '@/components/ui/table';
import { usePaginationQueryState } from '@/lib/pagination';
import { MonitorCog, PencilSparkles } from 'lucide-react';
import { parseAsBoolean, useQueryState } from 'nuqs';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePaginatedUsers } from '../../hooks/usePaginatedUsers';
import type { UsersListFilters } from '../../types/UserPaginated';

interface UsersTableProps {
  handleSelectUserId: (id: string) => void;
}

export default function UsersTable({ handleSelectUserId }: UsersTableProps) {
  const { params, setPage, setPageSize, setSearchTerm, setSort, reset } = usePaginationQueryState();

  const [isActive, setIsActive] = useQueryState(
    'isActive',
    parseAsBoolean.withOptions({ clearOnDefault: false }),
  );
  const [isActiveSynced, setIsActiveSynced] = useState(false);

  useEffect(() => {
    if (isActiveSynced) return;

    if (isActive === null) {
      void setIsActive(true, { history: 'replace' }).finally(() => setIsActiveSynced(true));
      return;
    }

    setIsActiveSynced(true);
  }, [isActive, isActiveSynced, setIsActive]);

  const filters = useMemo<UsersListFilters | undefined>(() => {
    if (!isActiveSynced) return { isActive: true };
    if (isActive === true) return { isActive: true };
    return undefined;
  }, [isActive, isActiveSynced]);

  const queryParams = useMemo(
    () => ({
      ...params,
      filters,
    }),
    [params, filters],
  );

  const { data, isLoading, isError, isSuccess, error, isFetching } = usePaginatedUsers(queryParams);

  const users = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 0;
  const page = data?.page ?? params.page;
  const pageSize = data?.pageSize ?? params.pageSize;

  const handleReset = useCallback(() => {
    reset();
    void setIsActive(true, { history: 'replace' });
  }, [reset, setIsActive]);

  const handleToggleAllUsers = useCallback(
    (checked: boolean) => {
      void setIsActive(checked ? null : true);
      setPage(1);
    },
    [setIsActive, setPage],
  );

  const filterItems: TableFilterItem[] = [
    {
      id: 'all-users',
      content: (
        <>
          <Switch
            id="all-users"
            checked={isActiveSynced && isActive !== true}
            onCheckedChange={handleToggleAllUsers}
          />
          <Label htmlFor="all-users">Todos los usuarios</Label>
        </>
      ),
    },
  ];

  const columns = [
    <SortableTableHead
      key="fullName"
      label="Usuario"
      field="fullName"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <SortableTableHead
      key="document"
      label="Documento"
      field="document"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <TableHead key="role">Rol</TableHead>,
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
      data={users}
      emptyMessage="Crea tu primer usuario"
      error={error}
      isLoading={isLoading || (isFetching && users.length === 0)}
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
      searchPlaceholder="Buscar por nombre, email, usuario o documento..."
    >
      {users.map((user) => (
        <TableRow key={user.id}>
          <TableCell>
            <div className="grid min-w-0 leading-tight">
              <span className="truncate font-medium">{user.fullName}</span>
              <span className="truncate text-xs text-muted-foreground">
                {user.username} · {user.email}
              </span>
            </div>
          </TableCell>

          <TableCell>
            <span className="text-sm">{user.document}</span>
          </TableCell>

          <TableCell>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-sm">{user.roleName}</span>
              {user.isSystemUser && (
                <Badge variant="outline">
                  <MonitorCog />
                  Sistema
                </Badge>
              )}
            </div>
          </TableCell>

          <TableCell>
            <ActiveStatusBadge
              isActive={user.isActive}
              activeLabel="Activo"
              inactiveLabel="Inactivo"
            />
          </TableCell>

          <TableCell>
            {!user.isSystemUser && (
              <Button
                title="Editar Usuario"
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={() => handleSelectUserId(user.id)}
              >
                <PencilSparkles />
              </Button>
            )}
          </TableCell>
        </TableRow>
      ))}
    </PaginatedTable>
  );
}
