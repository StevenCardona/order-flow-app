import { formatCop } from '@/modules/orders/utils/formatCop';
import type { DashboardCitySales } from '../types/Dashboard';
import { DashboardWidgetCard } from './DashboardWidgetCard';

type SalesByCityCardProps = {
  data?: DashboardCitySales[];
  isLoading: boolean;
  isError: boolean;
};

export function SalesByCityCard({ data, isLoading, isError }: SalesByCityCardProps) {
  return (
    <DashboardWidgetCard title="Ventas por ciudad" isLoading={isLoading} error={isError}>
      {!data?.length ? (
        <p className="text-sm text-muted-foreground">Sin ventas por ciudad en este rango.</p>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {data.map((row) => (
            <li key={row.city} className="flex items-center justify-between gap-3 text-sm">
              <span>{row.city}</span>
              <span className="font-medium tabular-nums">{formatCop(row.sales)}</span>
            </li>
          ))}
        </ul>
      )}
    </DashboardWidgetCard>
  );
}
