import { useEffect, useMemo, useState } from 'react';
import {
  Ban,
  FileText,
  LoaderCircle,
  MapPin,
  Save,
  Trash2,
  Truck,
  User,
} from 'lucide-react';
import { toast } from 'sonner';

import { DetailPanel } from '@/components/custom/panels/DetailPanel';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import { useCancelOrder } from '../../hooks/useCancelOrder';
import { useOrder } from '../../hooks/useOrder';
import { useUpdateOrder } from '../../hooks/useUpdateOrder';
import {
  EMPTY_ORDER_CAPABILITIES,
  PAYMENT_METHODS,
  type Order,
  type OrderStatus,
  type PaymentMethod,
  type UpdateOrderDTO,
} from '../../types/Orders';
import { formatCop } from '../../utils/formatCop';
import {
  amountsDiffer,
  previewOrderTotals,
  savedOrderTotals,
} from '../../utils/previewOrderTotals';
import OrderStatusBadge, { getOrderStatusConfig } from '../badges/OrderStatusBadge';
import PaymentMethodBadge, { getPaymentMethodConfig } from '../badges/PaymentMethodBadge';
import OrderProductCombobox from '../selectors/OrderProductCombobox';

const dateTimeFormatter = new Intl.DateTimeFormat('es-CO', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

interface ViewOrderPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  id: string;
}

type DraftItem = {
  key: string;
  id?: string;
  productId: string;
  name: string;
  sku: string;
  quantity: number;
  unitPrice: string;
  imageUrl: string | null;
  variants: Record<string, unknown> | null;
  observations: string | null;
};

type Draft = {
  status: OrderStatus;
  shippingMethodId: string;
  shippingAddress: string;
  shippingAddressDetails: string;
  paymentMethod: PaymentMethod;
  notes: string;
  items: DraftItem[];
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

function variantLabels(variants: Record<string, unknown> | null): string[] {
  if (!variants) return [];
  return Object.values(variants).filter((value): value is string => typeof value === 'string' && value.length > 0);
}

function formatWhen(value: Date | string | null | undefined): string {
  if (!value) return '—';
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return dateTimeFormatter.format(date);
}

function SummaryRow({
  label,
  current,
  previous,
  emphasize,
}: {
  label: string;
  current: number;
  previous: number;
  emphasize?: boolean;
}) {
  const changed = amountsDiffer(current, previous);
  return (
    <div className={cn('flex items-baseline justify-between gap-3', emphasize && 'border-t pt-1.5 font-semibold')}>
      <span className={emphasize ? undefined : 'text-muted-foreground'}>{label}</span>
      <span className="text-right">
        <span>{formatCop(current)}</span>
        {changed ? (
          <span className="text-muted-foreground ml-2 text-xs font-normal line-through">{formatCop(previous)}</span>
        ) : null}
      </span>
    </div>
  );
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
              <div className="grid grid-cols-1 gap-3 rounded-lg border p-3 text-sm sm:grid-cols-4">
                <div className="flex flex-col items-center justify-center text-center">
                  <p className="font-medium">{order.clientName ?? '—'}</p>
                  <p className="text-muted-foreground text-xs break-all">{order.clientEmail ?? '—'}</p>
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                  <span className="text-muted-foreground text-xs">Documento</span>
                  <span>{order.clientDocument ?? '—'}</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                  <span className="text-muted-foreground text-xs">Número</span>
                  <span>{order.clientCellphone ?? '—'}</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                  <span className="text-muted-foreground text-xs">Ciudad</span>
                  <span>{order.clientCity ?? '—'}</span>
                </div>
              </div>
            </section>

            <section className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  Agregar producto
                </h3>
                {capabilities.canEditItems ? (
                  <OrderProductCombobox
                    products={products}
                    isLoading={productsLoading}
                    isError={productsError}
                    onPick={addProduct}
                  />
                ) : null}
              </div>
              <ul className="max-h-[22rem] space-y-1.5 overflow-y-auto pr-1">
                {draft.items.map((item) => {
                  const maxQty = remainingStock(item.productId, item.key);
                  return (
                    <li key={item.key} className="flex items-center gap-2 rounded-md border px-2 py-1.5">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt="" className="size-9 shrink-0 rounded-md object-cover" />
                      ) : (
                        <div className="bg-muted size-9 shrink-0 rounded-md" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{item.name}</p>
                        <p className="text-muted-foreground truncate text-xs">{item.sku}</p>
                        <div className="flex flex-wrap gap-1">
                          {variantLabels(item.variants).map((label) => (
                            <Badge key={label} variant="secondary" className="h-5 px-1.5 text-[10px]">
                              {label}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        {capabilities.canEditItems ? (
                          <Input
                            type="number"
                            min={1}
                            max={Math.max(1, item.quantity + maxQty)}
                            className="h-7 w-14"
                            value={item.quantity}
                            onChange={(event) => {
                              const cap = item.quantity + maxQty;
                              const quantity = Math.min(cap, Math.max(1, Number(event.target.value) || 1));
                              if ((Number(event.target.value) || 1) > cap) {
                                toast.error('No hay stock suficiente para esa cantidad.');
                              }
                              setDraft({
                                ...draft,
                                items: draft.items.map((line) =>
                                  line.key === item.key ? { ...line, quantity } : line,
                                ),
                              });
                            }}
                          />
                        ) : (
                          <span>{item.quantity}</span>
                        )}
                        <span className="text-muted-foreground whitespace-nowrap">x {formatCop(item.unitPrice)}</span>
                        <p className="w-20 text-right text-sm font-medium">
                          {formatCop(Number(item.unitPrice) * item.quantity)}
                        </p>
                        {capabilities.canEditItems ? (
                          <Button
                            type="button"
                            size="icon-xs"
                            variant="ghost"
                            aria-label="Quitar producto"
                            disabled={draft.items.length <= 1}
                            onClick={() =>
                              setDraft({ ...draft, items: draft.items.filter((line) => line.key !== item.key) })
                            }
                          >
                            <Trash2 />
                          </Button>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Envío</h3>
              <div className="space-y-3 rounded-lg border p-3">
                <div className="space-y-1.5">
                  <Label htmlFor="shipping-address" className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5" />
                    Dirección
                  </Label>
                  {capabilities.canEditShipping ? (
                    <Input
                      id="shipping-address"
                      className="h-9"
                      value={draft.shippingAddress}
                      onChange={(event) => setDraft({ ...draft, shippingAddress: event.target.value })}
                    />
                  ) : (
                    <p className="text-sm">{order.shippingAddress}</p>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
                  <div className="space-y-1.5 sm:col-span-3">
                    <Label htmlFor="shipping-details" className="inline-flex items-center gap-1.5">
                      <FileText className="size-3.5" />
                      Detalles
                    </Label>
                    {capabilities.canEditShipping ? (
                      <Input
                        id="shipping-details"
                        className="h-9"
                        value={draft.shippingAddressDetails}
                        onChange={(event) => setDraft({ ...draft, shippingAddressDetails: event.target.value })}
                      />
                    ) : (
                      <p className="text-sm text-muted-foreground">{order.shippingAddressDetails || '—'}</p>
                    )}
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label className="inline-flex items-center gap-1.5">
                      <Truck className="size-3.5" />
                      Método de envío
                    </Label>
                    {capabilities.canEditShipping ? (
                      <Select
                        value={draft.shippingMethodId || 'none'}
                        onValueChange={(value) =>
                          setDraft({ ...draft, shippingMethodId: !value || value === 'none' ? '' : value })
                        }
                      >
                        <SelectTrigger className="h-9 w-full" aria-label="Método de envío">
                          <SelectValue>
                            {selectedShipping
                              ? `${selectedShipping.name} · ${formatCop(selectedShipping.price)}`
                              : 'Sin método'}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">Sin método</SelectItem>
                          {shippingMethods.map((method) => (
                            <SelectItem key={method.id} value={method.id}>
                              {method.name} · {formatCop(method.price)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="text-sm">
                        {order.shippingMethodName
                          ? `${order.shippingMethodName} · ${formatCop(order.shippingMethodPrice)}`
                          : 'Sin método'}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Resumen</h3>
              <div className="bg-muted/50 space-y-1.5 rounded-lg p-3 text-sm">
                <SummaryRow label="Subtotal" current={preview.subtotal} previous={saved.subtotal} />
                <SummaryRow label="Descuento" current={preview.discount} previous={saved.discount} />
                <SummaryRow label="Impuesto" current={preview.tax} previous={saved.tax} />
                <SummaryRow label="Envío" current={preview.shipping} previous={saved.shipping} />
                <SummaryRow label="Total" current={preview.total} previous={saved.total} emphasize />
                <SummaryRow label="Por cobrar" current={preview.moneyToCollect} previous={saved.moneyToCollect} />
                <SummaryRow label="Cobrado" current={preview.moneyCollected} previous={saved.moneyCollected} />
              </div>
            </section>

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
