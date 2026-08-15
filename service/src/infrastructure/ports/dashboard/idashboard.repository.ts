import type { DashboardDateRange } from '@/application/dashboard/shared/dashboard-range.model';
import type {
  DashboardCategorySales,
  DashboardCitySales,
  DashboardKpiTotals,
  DashboardSalesGranularity,
  DashboardSalesPoint,
  DashboardStatusCount,
  DashboardTopProduct,
} from '@/domain/dashboard/dashboard.entity';

export interface IDashboardRepository {
  getKpiTotals(range: DashboardDateRange): Promise<DashboardKpiTotals>;
  getSalesOverTime(
    range: DashboardDateRange,
    granularity: DashboardSalesGranularity,
  ): Promise<DashboardSalesPoint[]>;
  getStatusCounts(range: DashboardDateRange): Promise<DashboardStatusCount[]>;
  getTopProducts(range: DashboardDateRange, limit: number): Promise<DashboardTopProduct[]>;
  getSalesByCategory(range: DashboardDateRange): Promise<Omit<DashboardCategorySales, 'percent'>[]>;
  getSalesByCity(range: DashboardDateRange): Promise<DashboardCitySales[]>;
}
