import { ArrowDown, ArrowUp } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { formatCop } from '@/modules/orders/utils/formatCop';
import type { DashboardKpis } from '../types/Dashboard';

type KpiCardsProps = {
  data?: DashboardKpis;
  isLoading: boolean;
  isError: boolean;
};

function formatChange(value: number | null): string | null {
  if (value == null) return null;
  return `${Math.abs(value).toFixed(0)}%`;
}

function Trend({ value }: { value: number | null }) {
  const label = formatChange(value);
  if (label == null || value == null) {
    return <p className="text-xs text-muted-foreground">Sin periodo previo</p>;
  }

  const up = value >= 0;
  return (
    <p className={cn('flex items-center gap-1 text-xs font-medium', up ? 'text-emerald-600' : 'text-red-600')}>
      {up ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
      {label}
    </p>
  );
}

export function KpiCards({ data, isLoading, isError }: KpiCardsProps) {
  if (isLoading) {
    return (
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Card key={index}>
            <CardHeader>
              <Skeleton className="h-4 w-28" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return <p className="text-sm text-muted-foreground">No se pudieron cargar los indicadores.</p>;
  }

  const cards = [
    {
      title: 'Ventas totales',
      value: formatCop(data.totalSales),
      trend: data.totalSalesChangePercent,
    },
    {
      title: 'Ventas entregadas',
      value: formatCop(data.deliveredSales),
      trend: data.deliveredSalesChangePercent,
    },
    {
      title: 'Ticket promedio',
      value: formatCop(data.averageTicket),
      trend: data.averageTicketChangePercent,
    },
    {
      title: 'Pedidos pendientes',
      value: String(data.pendingCount),
      trend: data.pendingCountChangePercent,
      subtitle: `${data.inTransitCount} en tránsito`,
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">{card.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            <p className="text-2xl font-semibold tabular-nums">{card.value}</p>
            {'subtitle' in card && card.subtitle ? (
              <p className="text-xs text-muted-foreground">{card.subtitle}</p>
            ) : null}
            <Trend value={card.trend} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
