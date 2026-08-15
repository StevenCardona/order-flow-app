import type { DashboardSalesOverTime } from '@/domain/dashboard/dashboard.entity';
import type { DashboardSalesOverTimeResponseDTO } from './sales-over-time.response';

export function toSalesOverTimeResponse(
  series: DashboardSalesOverTime,
): DashboardSalesOverTimeResponseDTO {
  return series;
}
