import type { DashboardKpis } from '@/domain/dashboard/dashboard.entity';
import type { DashboardKpisResponseDTO } from './dashboard-kpis.response';

export function toDashboardKpisResponse(kpis: DashboardKpis): DashboardKpisResponseDTO {
  return kpis;
}
