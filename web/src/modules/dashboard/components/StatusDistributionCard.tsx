import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

import { getOrderStatusLabel } from '@/modules/orders/components/badges/OrderStatusBadge';
import type { DashboardStatusDistribution } from '../types/Dashboard';
import { DashboardWidgetCard } from './DashboardWidgetCard';

const STATUS_COLORS: Record<DashboardStatusDistribution['items'][number]['status'], string> = {
  processing: '#171717',
  pending: '#f97316',
  cancelled: '#a3a3a3',
  delivered: '#16a34a',
  shipped: '#7c3aed',
};

type StatusDistributionCardProps = {
  data?: DashboardStatusDistribution;
  isLoading: boolean;
  isError: boolean;
};

export function StatusDistributionCard({ data, isLoading, isError }: StatusDistributionCardProps) {
  const items =
    data?.items.map((item) => ({
      ...item,
      label: getOrderStatusLabel(item.status),
      color: STATUS_COLORS[item.status],
    })) ?? [];

  return (
    <DashboardWidgetCard title="Estado de pedidos" isLoading={isLoading} error={isError} skeletonClassName="h-64 w-full">
      {!data || data.total === 0 ? (
        <p className="text-sm text-muted-foreground">Sin pedidos en este rango.</p>
      ) : (
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <div className="relative h-52 w-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={items} dataKey="count" nameKey="label" innerRadius={58} outerRadius={82} strokeWidth={0}>
                  {items.map((item) => (
                    <Cell key={item.status} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <p className="text-2xl font-semibold tabular-nums">{data.total}</p>
            </div>
          </div>
          <ul className="flex flex-1 flex-col gap-1.5 text-sm">
            {items.map((item) => (
              <li key={item.status} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
                <span className="tabular-nums text-muted-foreground">{item.count}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </DashboardWidgetCard>
  );
}
