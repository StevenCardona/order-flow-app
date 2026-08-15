import { Progress, ProgressLabel } from '@/components/ui/progress';
import { formatCop } from '@/modules/orders/utils/formatCop';
import type { DashboardCategorySales } from '../types/Dashboard';
import { DashboardWidgetCard } from './DashboardWidgetCard';

type SalesByCategoryCardProps = {
  data?: DashboardCategorySales[];
  isLoading: boolean;
  isError: boolean;
};

export function SalesByCategoryCard({ data, isLoading, isError }: SalesByCategoryCardProps) {
  return (
    <DashboardWidgetCard title="Ventas por categoría" isLoading={isLoading} error={isError}>
      {!data?.length ? (
        <p className="text-sm text-muted-foreground">Sin ventas por categoría en este rango.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {data.map((row) => (
            <Progress key={row.categoryId} value={row.percent}>
              <div className="flex w-full items-center justify-between gap-2">
                <ProgressLabel>{row.name}</ProgressLabel>
                <span className="ml-auto text-sm text-muted-foreground tabular-nums">
                  {Math.round(row.percent)}% · {formatCop(row.sales)}
                </span>
              </div>
            </Progress>
          ))}
        </div>
      )}
    </DashboardWidgetCard>
  );
}
