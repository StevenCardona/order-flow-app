import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import OrderStatusBadge from '@/modules/orders/components/badges/OrderStatusBadge';
import PaymentMethodBadge from '@/modules/orders/components/badges/PaymentMethodBadge';
import OrderItemsEditor from '@/modules/orders/components/sections/OrderItemsEditor';
import OrderShippingFields from '@/modules/orders/components/sections/OrderShippingFields';
import OrderTotalsSummary from '@/modules/orders/components/sections/OrderTotalsSummary';
import type { OrderDraftItem } from '@/modules/orders/types/Orders';
import { savedOrderTotals } from '@/modules/orders/utils/previewOrderTotals';
import { useMemo } from 'react';
import { useClientOrders } from '../../hooks/useClientOrders';

const dateTimeFormatter = new Intl.DateTimeFormat('es-CO', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

interface ClientOrderDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  clientId: string;
  orderId: string;
}

export default function ClientOrderDetailModal({
  open,
  onOpenChange,
  clientId,
  orderId,
}: ClientOrderDetailModalProps) {
  const { data, isLoading, isError } = useClientOrders(clientId);
  const order = data?.orders.find((item) => item.id === orderId);

  const items = useMemo<OrderDraftItem[]>(
    () =>
      (order?.items ?? []).map((item) => ({
        key: item.id,
        id: item.id,
        productId: item.productId,
        name: item.product.name,
        sku: item.product.sku,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        imageUrl: item.product.imageUrl,
        variants: item.variants,
        observations: item.observations,
      })),
    [order],
  );

  const preview = order ? savedOrderTotals(order) : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-lg">
        <DialogHeader className="shrink-0 gap-3 border-b border-border/60 px-4 py-4 pr-12">
          <DialogTitle>
            Detalle del pedido
            {order ? <span className="text-muted-foreground font-normal"> #{order.orderNumber}</span> : null}
          </DialogTitle>
          <DialogDescription>
            {order
              ? `${dateTimeFormatter.format(new Date(order.createdAt))} · ${order.createdByName ?? '—'}`
              : 'Consulta el detalle del pedido seleccionado.'}
          </DialogDescription>
        </DialogHeader>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          ) : null}

          {isError ? <p className="text-destructive text-sm">No se pudo cargar el pedido.</p> : null}

          {!isLoading && !isError && !order ? (
            <p className="text-muted-foreground text-sm">No se encontró el pedido.</p>
          ) : null}

          {order && preview ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <OrderStatusBadge status={order.status} />
                <PaymentMethodBadge paymentMethod={order.paymentMethod} />
              </div>

              <OrderItemsEditor
                items={items}
                products={[]}
                canEdit={false}
                allowEmpty
                remainingStock={() => 0}
                onAdd={() => undefined}
                onQuantityChange={() => undefined}
                onRemove={() => undefined}
              />

              <OrderShippingFields
                address={order.shippingAddress}
                details={order.shippingAddressDetails ?? ''}
                shippingMethodId={order.shippingMethodId ?? ''}
                shippingMethods={[]}
                canEdit={false}
                readOnlyAddress={order.shippingAddress}
                readOnlyDetails={order.shippingAddressDetails}
                readOnlyMethodName={order.shippingMethodName}
                readOnlyMethodPrice={order.shippingMethodPrice}
                onAddressChange={() => undefined}
                onDetailsChange={() => undefined}
                onMethodChange={() => undefined}
              />

              <OrderTotalsSummary preview={preview} />

              {order.notes ? (
                <section className="space-y-1.5">
                  <h3 className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">Notas</h3>
                  <p className="rounded-lg border px-3 py-2 text-sm whitespace-pre-wrap">{order.notes}</p>
                </section>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="flex shrink-0 justify-end border-t bg-muted/50 px-4 py-3">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cerrar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
