import { useEffect, useMemo, useState } from 'react';
import { Ban, LoaderCircle, Save, User } from 'lucide-react';
import { toast } from 'sonner';

import { DetailPanel } from '@/components/custom/panels/DetailPanel';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { getApiErrorMessage } from '@/lib/apis/api';
import { cn } from '@/lib/utils';
import { useProducts } from '@/modules/catalog/products/hooks/useProducts';
import type { Product } from '@/modules/catalog/products/types/Products';
import { useShippingMethods } from '@/modules/catalog/shipping-methods/hooks/useShippingMethods';
import ClientSummaryCard from '@/modules/clients/components/ClientSummaryCard';
import { useCancelOrder } from '../../hooks/useCancelOrder';
import { useOrder } from '../../hooks/useOrder';
import { useUpdateOrder } from '../../hooks/useUpdateOrder';
import {
  EMPTY_ORDER_CAPABILITIES,
  PAYMENT_METHODS,
  type Order,
  type OrderDraftItem,
  type OrderStatus,
  type PaymentMethod,
  type UpdateOrderDTO,
} from '../../types/Orders';
import { previewOrderTotals, savedOrderTotals } from '../../utils/previewOrderTotals';
import OrderStatusBadge, { getOrderStatusConfig } from '../badges/OrderStatusBadge';
import PaymentMethodBadge, { getPaymentMethodConfig } from '../badges/PaymentMethodBadge';
import OrderItemsEditor from '../sections/OrderItemsEditor';
import OrderShippingFields from '../sections/OrderShippingFields';
import OrderTotalsSummary from '../sections/OrderTotalsSummary';

const dateTimeFormatter = new Intl.DateTimeFormat('es-CO', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

interface ViewOrderPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  id: string;
}

type Draft = {
  status: OrderStatus;
  shippingMethodId: string;
  shippingAddress: string;
  shippingAddressDetails: string;
  paymentMethod: PaymentMethod;
  notes: string;
  items: OrderDraftItem[];
};

function orderToDraft(order: Order): Draft {
  return {
    status: order.status,
    shippingMethodId: order.shippingMethodId ?? '',
    shippingAddress: order.shippingAddress,
    shippingAddressDetails: order.shippingAddressDetails ?? '',
    paymentMethod: order.paymentMethod,
    notes: order.notes ?? '',
    items: order.items.map((item) => ({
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
  };
}

function formatWhen(value: Date | string | null | undefined): string {
  if (!value) return '—';
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return dateTimeFormatter.format(date);
}

function OrderDetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-24 w-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-32 w-full" />
      </div>
      <Skeleton className="h-40 w-full" />
    </div>
  );
}

export default function ViewOrderPanel({ open, onOpenChange, id }: ViewOrderPanelProps) {
  const { data: order, isLoading, isError } = useOrder(id);
  const { data: products = [], isLoading: productsLoading, isError: productsError } = useProducts(true);
  const { data: shippingMethods = [] } = useShippingMethods(true);
  const updateOrder = useUpdateOrder();
  const cancelOrder = useCancelOrder();

  const [draft, setDraft] = useState<Draft | null>(null);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState('');

  useEffect(() => {
    if (order) {
      setDraft(orderToDraft(order));
    }
  }, [order]);

  const capabilities = order?.capabilities ?? EMPTY_ORDER_CAPABILITIES;
  const statusOptions = useMemo(() => {
    if (!order) return [];
    return [order.status, ...capabilities.allowedNextStatuses.filter((status) => status !== order.status)];
  }, [capabilities.allowedNextStatuses, order]);

  const selectedShipping = useMemo(
    () => shippingMethods.find((method) => method.id === draft?.shippingMethodId),
    [draft?.shippingMethodId, shippingMethods],
  );

  const shippingPrice = selectedShipping
    ? Number(selectedShipping.price)
    : Number(order?.shippingMethodPrice ?? 0);

  const preview = useMemo(() => {
    if (!draft || !order) return null;
    return previewOrderTotals(order, draft.items, shippingPrice, draft.status);
  }, [draft, order, shippingPrice]);

  const saved = useMemo(() => (order ? savedOrderTotals(order) : null), [order]);

  const productById = useMemo(() => new Map(products.map((product) => [product.id, product])), [products]);

  const remainingStock = (productId: string, exceptKey?: string) => {
    const stock = productById.get(productId)?.stock;
    if (stock == null || !draft) return Number.POSITIVE_INFINITY;
    const used = draft.items
      .filter((item) => item.productId === productId && item.key !== exceptKey)
      .reduce((sum, item) => sum + item.quantity, 0);
    return stock - used;
  };

  const handleSave = () => {
    if (!order || !draft) return;

    const body: UpdateOrderDTO = {};

    if (draft.status !== order.status) {
      body.status = draft.status;
    }

    if (capabilities.canEditShipping) {
      body.shippingMethodId = draft.shippingMethodId || null;
      body.shippingAddress = draft.shippingAddress;
      body.shippingAddressDetails = draft.shippingAddressDetails || null;
    }

    if (capabilities.canEditPayment) {
      body.paymentMethod = draft.paymentMethod;
    }

    if (capabilities.canEditNotes) {
      body.notes = draft.notes || null;
    }

    if (capabilities.canEditItems) {
      const grouped = new Map<string, number>();
      for (const item of draft.items) {
        grouped.set(item.productId, (grouped.get(item.productId) ?? 0) + item.quantity);
      }
      for (const [productId, quantity] of grouped) {
        const product = productById.get(productId);
        if (product && quantity > product.stock) {
          toast.error(`No hay stock suficiente de "${product.name}". Disponible: ${product.stock}.`);
          return;
        }
      }

      body.items = draft.items.map((item) => ({
        id: item.id,
        productId: item.productId,
        quantity: item.quantity,
        observations: item.observations,
        variants: item.variants,
      }));
    }

    if (Object.keys(body).length === 0) {
      toast.info('No hay cambios para guardar.');
      return;
    }

    updateOrder.mutate(
      { orderId: order.id, body },
      {
        onSuccess: () => toast.success('Pedido actualizado'),
        onError: (error) => toast.error(getApiErrorMessage(error, 'No se pudo actualizar el pedido.')),
      },
    );
  };

  const handleCancelOrder = () => {
    if (!order || !cancelReason.trim()) return;
    cancelOrder.mutate(
      { orderId: order.id, body: { reason: cancelReason.trim() } },
      {
        onSuccess: () => {
          toast.success('Pedido cancelado');
          setCancelOpen(false);
          setCancelReason('');
        },
        onError: (error) => toast.error(getApiErrorMessage(error, 'No se pudo cancelar el pedido.')),
      },
    );
  };

  const addProduct = (product: Product) => {
    if (!draft) return;
    if (remainingStock(product.id) < 1) {
      toast.error(`No hay stock suficiente de "${product.name}".`);
      return;
    }
    setDraft({
      ...draft,
      items: [
        ...draft.items,
        {
          key: `new-${product.id}-${Date.now()}`,
          productId: product.id,
          name: product.name,
          sku: product.sku,
          quantity: 1,
          unitPrice: product.price,
          imageUrl: product.imageUrl,
          variants: null,
          observations: null,
        },
      ],
    });
  };

  return (
    <DetailPanel open={open} onOpenChange={onOpenChange} size="xl">
      <DetailPanel.Header>
        <div className="min-w-0 pr-2">
          <h2 className="text-base font-semibold leading-tight">
            Detalle del pedido
            {order ? <span className="text-muted-foreground font-normal"> #{order.orderNumber}</span> : null}
          </h2>
          {order ? (
            <p className="text-muted-foreground mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              <span className="inline-flex items-center gap-1.5">
                <User className="size-3.5 shrink-0" />
                {order.createdByName ?? '—'} · {formatWhen(order.createdAt)}
              </span>
              {order.updatedAt ? (
                <span className="inline-flex items-center gap-1.5">
                  Actualizado {formatWhen(order.updatedAt)}
                </span>
              ) : null}
            </p>
          ) : (
            <Skeleton className="mt-1 h-3 w-48" />
          )}
        </div>
      </DetailPanel.Header>

      <DetailPanel.Body className="space-y-6">
        {isLoading ? <OrderDetailSkeleton /> : null}
        {isError ? <p className="text-sm text-destructive">No se pudo cargar el pedido.</p> : null}
        {order && draft && preview && saved ? (
          <>
            <section className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Cliente</h3>
              <ClientSummaryCard
                fullName={order.clientName}
                document={order.clientDocument}
                cellphone={order.clientCellphone}
                city={order.clientCity}
                email={order.clientEmail}
              />
            </section>

            <OrderItemsEditor
              items={draft.items}
              products={products}
              productsLoading={productsLoading}
              productsError={productsError}
              canEdit={capabilities.canEditItems}
              allowEmpty={false}
              remainingStock={remainingStock}
              onAdd={addProduct}
              onQuantityChange={(key, quantity) =>
                setDraft({
                  ...draft,
                  items: draft.items.map((line) => (line.key === key ? { ...line, quantity } : line)),
                })
              }
              onRemove={(key) => setDraft({ ...draft, items: draft.items.filter((line) => line.key !== key) })}
            />

            <OrderShippingFields
              address={draft.shippingAddress}
              details={draft.shippingAddressDetails}
              shippingMethodId={draft.shippingMethodId}
              shippingMethods={shippingMethods}
              canEdit={capabilities.canEditShipping}
              readOnlyAddress={order.shippingAddress}
              readOnlyDetails={order.shippingAddressDetails}
              readOnlyMethodName={order.shippingMethodName}
              readOnlyMethodPrice={order.shippingMethodPrice}
              onAddressChange={(value) => setDraft({ ...draft, shippingAddress: value })}
              onDetailsChange={(value) => setDraft({ ...draft, shippingAddressDetails: value })}
              onMethodChange={(value) => setDraft({ ...draft, shippingMethodId: value })}
            />

            <OrderTotalsSummary preview={preview} previous={saved} />

            <section className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Notas</h3>
              {capabilities.canEditNotes ? (
                <Textarea
                  placeholder="Agregar nota interna…"
                  value={draft.notes}
                  onChange={(event) => setDraft({ ...draft, notes: event.target.value })}
                />
              ) : (
                <p className="text-sm text-muted-foreground">{order.notes || 'Sin notas'}</p>
              )}
            </section>
          </>
        ) : null}
      </DetailPanel.Body>

      {order && draft ? (
        <DetailPanel.Footer className="flex-row flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {capabilities.allowedNextStatuses.length > 0 ? (
              <Select
                value={draft.status}
                onValueChange={(value) => {
                  if (!value) return;
                  setDraft({ ...draft, status: value as OrderStatus });
                }}
              >
                <SelectTrigger className="w-fit min-w-44" aria-label="Estado del pedido">
                  <SelectValue>
                    <OrderStatusBadge status={draft.status} />
                  </SelectValue>
                </SelectTrigger>
                <SelectContent align="start">
                  {statusOptions.map((status) => {
                    const config = getOrderStatusConfig(status);
                    const Icon = config.icon;
                    return (
                      <SelectItem key={status} value={status} className="whitespace-normal">
                        <span className={cn('inline-flex items-center gap-1.5 rounded-md px-1.5 py-0.5 text-xs', config.className)}>
                          <Icon className="size-3.5" />
                          {config.label}
                        </span>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            ) : (
              <OrderStatusBadge status={order.status} />
            )}

            {capabilities.canEditPayment ? (
              <Select
                value={draft.paymentMethod}
                onValueChange={(value) => {
                  if (!value) return;
                  setDraft({ ...draft, paymentMethod: value as PaymentMethod });
                }}
              >
                <SelectTrigger className="w-fit min-w-44" aria-label="Método de pago">
                  <SelectValue>
                    <PaymentMethodBadge paymentMethod={draft.paymentMethod} />
                  </SelectValue>
                </SelectTrigger>
                <SelectContent align="start">
                  {PAYMENT_METHODS.map((method) => {
                    const config = getPaymentMethodConfig(method);
                    const Icon = config.icon;
                    return (
                      <SelectItem key={method} value={method}>
                        <span className="inline-flex items-center gap-1.5">
                          <Icon className="size-3.5" />
                          {config.label}
                        </span>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            ) : (
              <PaymentMethodBadge paymentMethod={order.paymentMethod} />
            )}
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            {capabilities.canUpdate ? (
              <Button type="button" onClick={handleSave} disabled={updateOrder.isPending}>
                {updateOrder.isPending ? <LoaderCircle className="animate-spin" /> : <Save />}
                {updateOrder.isPending ? 'Guardando' : 'Guardar'}
              </Button>
            ) : null}
            {capabilities.canCancel ? (
              <Button type="button" variant="destructive" onClick={() => setCancelOpen(true)}>
                <Ban />
                Cancelar
              </Button>
            ) : null}
          </div>
        </DetailPanel.Footer>
      ) : null}

      <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancelar pedido</DialogTitle>
            <DialogDescription>Indica el motivo. Quedará registrado en las notas del pedido.</DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Motivo de cancelación"
            value={cancelReason}
            onChange={(event) => setCancelReason(event.target.value)}
          />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setCancelOpen(false)}>
              Volver
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={!cancelReason.trim() || cancelOrder.isPending}
              onClick={handleCancelOrder}
            >
              {cancelOrder.isPending ? <LoaderCircle className="animate-spin" /> : null}
              {cancelOrder.isPending ? 'Cancelando' : 'Confirmar cancelación'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DetailPanel>
  );
}
