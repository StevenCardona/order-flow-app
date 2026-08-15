import type { DashboardCitySales } from '@/domain/dashboard/dashboard.entity';
import type { DashboardCitySalesResponseDTO } from './sales-by-city.response';

export function toSalesByCityResponse(row: DashboardCitySales): DashboardCitySalesResponseDTO {
  return row;
}
