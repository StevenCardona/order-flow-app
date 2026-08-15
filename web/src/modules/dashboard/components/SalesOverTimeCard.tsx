import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import { formatCop } from '@/modules/orders/utils/formatCop';
import type { DashboardSalesOverTime } from '../types/Dashboard';
import { DashboardWidgetCard } from './DashboardWidgetCard';

type SalesOverTimeCardProps = {
  data?: DashboardSalesOverTime;
  isLoading: boolean;
  isError: boolean;
};

function formatPeriod(period: string, granularity: DashboardSalesOverTime['granularity']): string {
  if (granularity === 'hour') {
    const hour = period.slice(11, 13);
    return `${hour}:00`;
  }
  return new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short' }).format(new Date(`${period}T00:00:00`));
}

export function SalesOverTimeCard({ data, isLoading, isError }: SalesOverTimeCardProps) {
  const points =
    data?.points.map((point) => ({
      label: formatPeriod(point.period, data.granularity),
      total: Number(point.totalSales),
      delivered: Number(point.deliveredSales),
    })) ?? [];

  return (
    <DashboardWidgetCard title="Ventas en el tiempo" isLoading={isLoading} error={isError} skeletonClassName="h-64 w-full">
      {points.length === 0 ? (
        <p className="text-sm text-muted-foreground">Sin ventas en este rango.</p>
      ) : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={points} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(value) => formatCop(value)} width={72} />
              <Tooltip
                formatter={(value) => formatCop(typeof value === 'number' ? value : Number(value))}
                labelClassName="text-xs"
              />
              <Area type="monotone" dataKey="total" name="Ventas totales" stroke="var(--foreground)" fill="var(--foreground)" fillOpacity={0.12} />
              <Area type="monotone" dataKey="delivered" name="Ventas entregadas" stroke="var(--chart-2, #16a34a)" fill="var(--chart-2, #16a34a)" fillOpacity={0.12} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </DashboardWidgetCard>
  );
}
