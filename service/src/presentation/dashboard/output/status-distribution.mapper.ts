import type { DashboardStatusDistribution } from '@/domain/dashboard/dashboard.entity';
import type { DashboardStatusDistributionResponseDTO } from './status-distribution.response';

export function toStatusDistributionResponse(
  distribution: DashboardStatusDistribution,
): DashboardStatusDistributionResponseDTO {
  return distribution;
}
