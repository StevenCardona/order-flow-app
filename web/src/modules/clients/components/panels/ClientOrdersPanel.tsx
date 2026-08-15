import { StickyNote } from 'lucide-react';

import { DetailPanel } from '@/components/custom/panels/DetailPanel';
import { Skeleton } from '@/components/ui/skeleton';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import OrderStatusBadge from '@/modules/orders/components/badges/OrderStatusBadge';
import PaymentMethodBadge from '@/modules/orders/components/badges/PaymentMethodBadge';
import { formatCop } from '@/modules/orders/utils/formatCop';
import { useClientOrders } from '../../hooks/useClientOrders';
import ClientOrderDetailModal from '../modals/ClientOrderDetailModal';

const dateFormatter = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

interface ClientOrdersPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  clientId: string;
  selectedOrderId: string | null;
  onSelectOrder: (id: string) => void;
  onClearOrder: () => void;
}

export default function ClientOrdersPanel({
  open,
  onOpenChange,
  clientId,
  selectedOrderId,
  onSelectOrder,
  onClearOrder,
}: ClientOrdersPanelProps) {
  const { data, isLoading, isError } = useClientOrders(clientId);
  const orders = data?.orders ?? [];

  return (
    <DetailPanel open={open} onOpenChange={onOpenChange} size="md">
      <DetailPanel.Header>
        <h2 className="text-base font-semibold leading-tight">Pedidos del cliente</h2>
        <p className="text-muted-foreground truncate text-sm">{data?.fullName ?? 'Cargando…'}</p>
      </DetailPanel.Header>

      <DetailPanel.Body className="space-y-2">
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        ) : null}

        {isError ? <p className="text-destructive text-sm">No se pudieron cargar los pedidos.</p> : null}

        {!isLoading && !isError && orders.length === 0 ? (
          <p className="text-muted-foreground rounded-md border border-dashed px-3 py-6 text-center text-sm">
            Este cliente aún no tiene pedidos.
          </p>
        ) : null}

        {orders.map((order) => (
          <button
            key={order.id}
            type="button"
            className={cn(
              'hover:bg-muted/60 w-full cursor-pointer rounded-lg border px-3 py-2.5 text-left transition-colors',
              selectedOrderId === order.id && 'border-ring bg-muted/50',
            )}
            onClick={() => onSelectOrder(order.id)}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex min-w-0 items-center gap-1.5">
                  <p className="truncate text-sm font-medium">#{order.orderNumber}</p>
                  {order.notes?.trim() ? (
                    <Tooltip>
                      <TooltipTrigger
                        render={
                          <span
                            className="text-muted-foreground inline-flex shrink-0"
                            aria-label="Ver nota del pedido"
                            onClick={(event) => event.stopPropagation()}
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
                <p className="text-muted-foreground text-xs">
                  {dateFormatter.format(new Date(order.createdAt))} · {order.items.length} producto
                  {order.items.length === 1 ? '' : 's'}
                </p>
                <p className="mt-1 text-sm font-medium tabular-nums">{formatCop(order.totalPrice)}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <OrderStatusBadge status={order.status} />
                <PaymentMethodBadge paymentMethod={order.paymentMethod} />
              </div>
            </div>
          </button>
        ))}
      </DetailPanel.Body>

      {selectedOrderId ? (
        <ClientOrderDetailModal
          open
          clientId={clientId}
          orderId={selectedOrderId}
          onOpenChange={(nextOpen) => {
            if (!nextOpen) onClearOrder();
          }}
        />
      ) : null}
    </DetailPanel>
  );
}
