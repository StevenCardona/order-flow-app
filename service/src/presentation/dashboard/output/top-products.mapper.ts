import type { DashboardTopProduct } from '@/domain/dashboard/dashboard.entity';
import type { DashboardTopProductResponseDTO } from './top-products.response';

export function toTopProductResponse(row: DashboardTopProduct): DashboardTopProductResponseDTO {
  return row;
}
