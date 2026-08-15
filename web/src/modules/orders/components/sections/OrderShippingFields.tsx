import { FileText, MapPin, Truck } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { ShippingMethod } from '@/modules/catalog/shipping-methods/types/ShippingMethods';
import { formatCop } from '../../utils/formatCop';

type OrderShippingFieldsProps = {
  address: string;
  details: string;
  shippingMethodId: string;
  shippingMethods: ShippingMethod[];
  canEdit: boolean;
  readOnlyAddress?: string;
  readOnlyDetails?: string | null;
  readOnlyMethodName?: string | null;
  readOnlyMethodPrice?: string | null;
  onAddressChange: (value: string) => void;
  onDetailsChange: (value: string) => void;
  onMethodChange: (value: string) => void;
};

export default function OrderShippingFields({
  address,
  details,
  shippingMethodId,
  shippingMethods,
  canEdit,
  readOnlyAddress,
  readOnlyDetails,
  readOnlyMethodName,
  readOnlyMethodPrice,
  onAddressChange,
  onDetailsChange,
  onMethodChange,
}: OrderShippingFieldsProps) {
  const selectedShipping = shippingMethods.find((method) => method.id === shippingMethodId);

  return (
    <section className="space-y-2">
      <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Envío</h3>
      <div className="space-y-3 rounded-lg border p-3">
        <div className="space-y-1.5">
          <Label htmlFor="shipping-address" className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" />
            Dirección
          </Label>
          {canEdit ? (
            <Input
              id="shipping-address"
              className="h-9"
              placeholder="Calle, número, colonia…"
              value={address}
              onChange={(event) => onAddressChange(event.target.value)}
            />
          ) : (
            <p className="text-sm">{readOnlyAddress ?? address}</p>
          )}
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
          <div className="space-y-1.5 sm:col-span-3">
            <Label htmlFor="shipping-details" className="inline-flex items-center gap-1.5">
              <FileText className="size-3.5" />
              Detalles
            </Label>
            {canEdit ? (
              <Input
                id="shipping-details"
                className="h-9"
                placeholder="Apto, piso, referencia…"
                value={details}
                onChange={(event) => onDetailsChange(event.target.value)}
              />
            ) : (
              <p className="text-sm text-muted-foreground">{readOnlyDetails || '—'}</p>
            )}
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label className="inline-flex items-center gap-1.5">
              <Truck className="size-3.5" />
              Método de envío
            </Label>
            {canEdit ? (
              <Select
                value={shippingMethodId || 'none'}
                onValueChange={(value) => onMethodChange(!value || value === 'none' ? '' : value)}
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
                {readOnlyMethodName
                  ? `${readOnlyMethodName} · ${formatCop(readOnlyMethodPrice)}`
                  : 'Sin método'}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
