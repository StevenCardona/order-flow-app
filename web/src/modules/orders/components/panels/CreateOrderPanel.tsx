import { useMemo, useState } from 'react';
import { LoaderCircle, Plus } from 'lucide-react';
import { toast } from 'sonner';

import { DetailPanel } from '@/components/custom/panels/DetailPanel';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { getApiErrorMessage } from '@/lib/apis/api';
import { useProducts } from '@/modules/catalog/products/hooks/useProducts';
import type { Product } from '@/modules/catalog/products/types/Products';
import { useShippingMethods } from '@/modules/catalog/shipping-methods/hooks/useShippingMethods';
import ClientCombobox from '@/modules/clients/components/selectors/ClientCombobox';
import type { Client } from '@/modules/clients/types/Clients';
import { useCreateOrder } from '../../hooks/useCreateOrder';
import {
  PAYMENT_METHODS,
  type CreateOrderDTO,
  type OrderDraftItem,
  type PaymentMethod,
} from '../../types/Orders';
import { previewDraftOrderTotals } from '../../utils/previewOrderTotals';
import OrderStatusBadge from '../badges/OrderStatusBadge';
import PaymentMethodBadge, { getPaymentMethodConfig } from '../badges/PaymentMethodBadge';
import OrderItemsEditor from '../sections/OrderItemsEditor';
import OrderShippingFields from '../sections/OrderShippingFields';
import OrderTotalsSummary from '../sections/OrderTotalsSummary';

interface CreateOrderPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Draft = {
  shippingMethodId: string;
  shippingAddress: string;
  shippingAddressDetails: string;
  paymentMethod: PaymentMethod;
  notes: string;
  items: OrderDraftItem[];
};

const EMPTY_DRAFT: Draft = {
  shippingMethodId: '',
  shippingAddress: '',
  shippingAddressDetails: '',
  paymentMethod: 'cash',
  notes: '',
  items: [],
};

export default function CreateOrderPanel({ open, onOpenChange }: CreateOrderPanelProps) {
  const { data: products = [], isLoading: productsLoading, isError: productsError } = useProducts(true);
  const { data: shippingMethods = [] } = useShippingMethods(true);
  const createOrder = useCreateOrder();

  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [client, setClient] = useState<Client | null>(null);
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);

  const selectedShipping = useMemo(
    () => shippingMethods.find((method) => method.id === draft.shippingMethodId),
    [draft.shippingMethodId, shippingMethods],
  );

  const shippingPrice = selectedShipping ? Number(selectedShipping.price) : 0;
  const preview = useMemo(
    () => previewDraftOrderTotals(draft.items, shippingPrice, 'pending'),
    [draft.items, shippingPrice],
  );

  const productById = useMemo(() => new Map(products.map((product) => [product.id, product])), [products]);

  const remainingStock = (productId: string, exceptKey?: string) => {
    const stock = productById.get(productId)?.stock;
    if (stock == null) return Number.POSITIVE_INFINITY;
    const used = draft.items
      .filter((item) => item.productId === productId && item.key !== exceptKey)
      .reduce((sum, item) => sum + item.quantity, 0);
    return stock - used;
  };

  const addProduct = (product: Product) => {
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

  const canSubmit =
    Boolean(client) &&
    draft.shippingAddress.trim().length > 0 &&
    draft.items.length > 0 &&
    !createOrder.isPending;

  const handleSubmit = () => {
    if (!client) {
      toast.error('Selecciona un cliente.');
      return;
    }
    if (!draft.shippingAddress.trim()) {
      toast.error('La dirección de envío es obligatoria.');
      return;
    }
    if (draft.items.length === 0) {
      toast.error('Agrega al menos un producto.');
      return;
    }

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

    const body: CreateOrderDTO = {
      idempotencyKey,
      clientId: client.id,
      shippingMethodId: draft.shippingMethodId || null,
      shippingAddress: draft.shippingAddress.trim(),
      shippingAddressDetails: draft.shippingAddressDetails.trim() || null,
      paymentMethod: draft.paymentMethod,
      notes: draft.notes.trim() || null,
      items: draft.items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        observations: item.observations,
        variants: item.variants,
      })),
    };

    createOrder.mutate(body, {
      onSuccess: (order) => {
        toast.success(`Pedido ${order.orderNumber} creado`);
        onOpenChange(false);
      },
      onError: (error) => toast.error(getApiErrorMessage(error, 'No se pudo crear el pedido.')),
    });
  };

  return (
    <DetailPanel open={open} onOpenChange={onOpenChange} size="xl">
      <DetailPanel.Header>
        <div className="flex min-w-0 flex-wrap items-center gap-2 pr-2">
          <h2 className="text-base font-semibold leading-tight">Crear Nuevo Pedido</h2>
          <OrderStatusBadge status="pending" />
        </div>
      </DetailPanel.Header>

      <DetailPanel.Body className="space-y-6">
        <section className="space-y-2">
          <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Cliente</h3>
          <ClientCombobox value={client} onChange={setClient} disabled={createOrder.isPending} />
        </section>

        <OrderItemsEditor
          items={draft.items}
          products={products}
          productsLoading={productsLoading}
          productsError={productsError}
          canEdit={!createOrder.isPending}
          allowEmpty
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
          canEdit={!createOrder.isPending}
          onAddressChange={(value) => setDraft({ ...draft, shippingAddress: value })}
          onDetailsChange={(value) => setDraft({ ...draft, shippingAddressDetails: value })}
          onMethodChange={(value) => setDraft({ ...draft, shippingMethodId: value })}
        />

        <OrderTotalsSummary preview={preview} showCollection={false} />

        <section className="space-y-2">
          <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Notas</h3>
          <Textarea
            placeholder="Agregar nota interna…"
            value={draft.notes}
            disabled={createOrder.isPending}
            onChange={(event) => setDraft({ ...draft, notes: event.target.value })}
          />
        </section>
      </DetailPanel.Body>

      <DetailPanel.Footer className="flex-row flex-wrap items-center justify-between gap-3">
        <Select
          value={draft.paymentMethod}
          onValueChange={(value) => {
            if (!value) return;
            setDraft({ ...draft, paymentMethod: value as PaymentMethod });
          }}
        >
          <SelectTrigger className="w-fit min-w-44" aria-label="Método de pago" disabled={createOrder.isPending}>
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

        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button type="button" variant="outline" disabled={createOrder.isPending} onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={!canSubmit}>
            {createOrder.isPending ? <LoaderCircle className="animate-spin" /> : <Plus />}
            {createOrder.isPending ? 'Creando' : 'Crear Pedido'}
          </Button>
        </div>
      </DetailPanel.Footer>
    </DetailPanel>
  );
}
