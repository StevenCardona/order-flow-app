import { PaginatedTable, SortableTableHead, type TableFilterItem } from '@/components/table-paginated';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TableCell, TableHead, TableRow } from '@/components/ui/table';
import { usePaginationQueryState } from '@/lib/pagination';
import { cn } from '@/lib/utils';
import { Eye, StickyNote } from 'lucide-react';
import { parseAsStringLiteral, useQueryState } from 'nuqs';
import { useCallback, useMemo } from 'react';
import { usePaginatedOrders } from '../../hooks/usePaginatedOrders';
import type { OrdersListFilters } from '../../types/OrderPaginated';
import { ORDER_STATUSES, PAYMENT_METHODS } from '../../types/Orders';
import { getClientInitials } from '../../utils/clientInitials';
import { formatCop } from '../../utils/formatCop';
import OrderStatusBadge, { getOrderStatusLabel } from '../badges/OrderStatusBadge';
import PaymentMethodBadge, { getPaymentMethodLabel } from '../badges/PaymentMethodBadge';

const dateFormatter = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

interface OrdersTableProps {
  handleSelectOrderId: (id: string) => void;
}

export default function OrdersTable({ handleSelectOrderId }: OrdersTableProps) {
  const { params, setPage, setPageSize, setSearchTerm, setSort, reset } = usePaginationQueryState({
    defaultOrderBy: 'createdAt',
    defaultOrder: 'desc',
  });

  const [status, setStatus] = useQueryState('status', parseAsStringLiteral(ORDER_STATUSES));
  const [paymentMethod, setPaymentMethod] = useQueryState(
    'paymentMethod',
    parseAsStringLiteral(PAYMENT_METHODS),
  );

  const filters = useMemo<OrdersListFilters | undefined>(() => {
    const next: OrdersListFilters = {};

    if (status) {
      next.status = status;
    }

    if (paymentMethod) {
      next.paymentMethod = paymentMethod;
    }

    return Object.keys(next).length > 0 ? next : undefined;
  }, [paymentMethod, status]);

  const queryParams = useMemo(
    () => ({
      ...params,
      filters,
    }),
    [params, filters],
  );

  const { data, isLoading, isError, isSuccess, error, isFetching } = usePaginatedOrders(queryParams);

  const orders = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 0;
  const page = data?.page ?? params.page;
  const pageSize = data?.pageSize ?? params.pageSize;

  const handleReset = useCallback(() => {
    reset();
    void setStatus(null, { history: 'replace' });
    void setPaymentMethod(null, { history: 'replace' });
  }, [reset, setPaymentMethod, setStatus]);

  const filterItems: TableFilterItem[] = [
    {
      id: 'status',
      content: (
        <Select
          value={status ?? 'all'}
          onValueChange={(value) => {
            void setStatus(value && value !== 'all' ? (value as (typeof ORDER_STATUSES)[number]) : null);
            setPage(1);
          }}
        >
          <SelectTrigger size="sm" className="min-w-40" aria-label="Filtrar por estado">
            <SelectValue>{status ? getOrderStatusLabel(status) : 'Estado'}</SelectValue>
          </SelectTrigger>
          <SelectContent align="start" alignItemWithTrigger={false}>
            <SelectItem value="all">Todos los estados</SelectItem>
            {ORDER_STATUSES.map((value) => (
              <SelectItem key={value} value={value}>
                {getOrderStatusLabel(value)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ),
    },
    {
      id: 'paymentMethod',
      content: (
        <Select
          value={paymentMethod ?? 'all'}
          onValueChange={(value) => {
            void setPaymentMethod(
              value && value !== 'all' ? (value as (typeof PAYMENT_METHODS)[number]) : null,
            );
            setPage(1);
          }}
        >
          <SelectTrigger size="sm" className="min-w-44" aria-label="Filtrar por método de pago">
            <SelectValue>{paymentMethod ? getPaymentMethodLabel(paymentMethod) : 'Método de pago'}</SelectValue>
          </SelectTrigger>
          <SelectContent align="start" alignItemWithTrigger={false}>
            <SelectItem value="all">Todos los métodos</SelectItem>
            {PAYMENT_METHODS.map((value) => (
              <SelectItem key={value} value={value}>
                {getPaymentMethodLabel(value)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ),
    },
  ];

  const columns = [
    <SortableTableHead
      key="orderNumber"
      label="Pedido"
      field="orderNumber"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <TableHead key="client">Cliente</TableHead>,
    <SortableTableHead
      key="status"
      label="Estado"
      field="status"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <TableHead key="payment">Pago</TableHead>,
    <SortableTableHead
      key="shippingMethod"
      label="Envío"
      field="shippingMethod"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <SortableTableHead
      key="totalPrice"
      label="Total"
      field="totalPrice"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <SortableTableHead
      key="createdAt"
      label="Fecha"
      field="createdAt"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <TableHead key="acciones">Acciones</TableHead>,
  ];

  return (
    <PaginatedTable
      columns={columns}
      data={orders}
      emptyMessage="Crea tu primer pedido"
      error={error}
      isLoading={isLoading || (isFetching && orders.length === 0)}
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
      searchPlaceholder="Buscar por número o cliente..."
    >
      {orders.map((order) => (
        <TableRow
          key={order.id}
          className={cn(order.status === 'cancelled' && 'text-muted-foreground line-through')}
        >
          <TableCell>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold">#{order.orderNumber}</span>
              {order.notes?.trim() ? (
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        className="text-muted-foreground"
                        aria-label="Ver nota del pedido"
                      />
                    }
                  >
                    <StickyNote className="size-3.5" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs whitespace-pre-wrap text-left">
                    {order.notes}
                  </TooltipContent>
                </Tooltip>
              ) : null}
            </div>
          </TableCell>

          <TableCell>
            <div className="flex min-w-0 items-center gap-2">
              <Avatar className="size-7">
                <AvatarFallback className="bg-muted text-[10px] font-medium text-muted-foreground">
                  {getClientInitials(order.clientName)}
                </AvatarFallback>
              </Avatar>
              <span className="truncate">{order.clientName ?? '—'}</span>
            </div>
          </TableCell>

          <TableCell>
            <OrderStatusBadge status={order.status} />
          </TableCell>

          <TableCell>
            <PaymentMethodBadge paymentMethod={order.paymentMethod} />
          </TableCell>

          <TableCell>{order.shippingMethodName ?? '—'}</TableCell>

          <TableCell>
            <span
              className={cn(
                'font-semibold tabular-nums',
                order.status === 'delivered' && 'text-emerald-600',
              )}
            >
              {formatCop(order.totalPrice)}
            </span>
          </TableCell>

          <TableCell className="text-muted-foreground">
            {dateFormatter.format(new Date(order.createdAt))}
          </TableCell>

          <TableCell>
            <Button
              title="Ver"
              variant="ghost"
              size="sm"
              className="cursor-pointer"
              onClick={() => handleSelectOrderId(order.id)}
            >
              <Eye />
              Ver
            </Button>
          </TableCell>
        </TableRow>
      ))}
    </PaginatedTable>
  );
}
