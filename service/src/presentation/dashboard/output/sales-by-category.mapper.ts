import type { DashboardCategorySales } from '@/domain/dashboard/dashboard.entity';
import type { DashboardCategorySalesResponseDTO } from './sales-by-category.response';

export function toSalesByCategoryResponse(
  row: DashboardCategorySales,
): DashboardCategorySalesResponseDTO {
  return row;
}
