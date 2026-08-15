import { Package } from 'lucide-react';

import { formatCop } from '@/modules/orders/utils/formatCop';
import type { DashboardTopProduct } from '../types/Dashboard';
import { DashboardWidgetCard } from './DashboardWidgetCard';

type TopProductsCardProps = {
  data?: DashboardTopProduct[];
  isLoading: boolean;
  isError: boolean;
};

export function TopProductsCard({ data, isLoading, isError }: TopProductsCardProps) {
  return (
    <DashboardWidgetCard title="Productos más vendidos" isLoading={isLoading} error={isError}>
      {!data?.length ? (
        <p className="text-sm text-muted-foreground">Sin productos vendidos en este rango.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {data.map((product) => (
            <li key={product.productId} className="flex items-center gap-3">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt=""
                  className="size-10 rounded-md object-cover"
                />
              ) : (
                <div className="flex size-10 items-center justify-center rounded-md bg-muted">
                  <Package className="size-4 text-muted-foreground" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{product.name}</p>
                <p className="text-xs text-muted-foreground tabular-nums">{formatCop(product.sales)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </DashboardWidgetCard>
  );
}
