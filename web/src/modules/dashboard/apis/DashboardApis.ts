import { api } from '@/lib/apis/api';
import type {
  DashboardCategorySales,
  DashboardCitySales,
  DashboardDateRange,
  DashboardKpis,
  DashboardSalesOverTime,
  DashboardStatusDistribution,
  DashboardTopProduct,
} from '../types/Dashboard';

const BASE_API = '/api/v1/dashboard';

function rangeQuery(range: DashboardDateRange): string {
  return `startDate=${encodeURIComponent(range.startDate)}&endDate=${encodeURIComponent(range.endDate)}`;
}

export const DASHBOARD_APIS = {
  getKpis: (range: DashboardDateRange) =>
    api.get<DashboardKpis>(`${BASE_API}/kpis?${rangeQuery(range)}`),
  getSalesOverTime: (range: DashboardDateRange) =>
    api.get<DashboardSalesOverTime>(`${BASE_API}/sales-over-time?${rangeQuery(range)}`),
  getStatusDistribution: (range: DashboardDateRange) =>
    api.get<DashboardStatusDistribution>(`${BASE_API}/status-distribution?${rangeQuery(range)}`),
  getTopProducts: (range: DashboardDateRange) =>
    api.get<DashboardTopProduct[]>(`${BASE_API}/top-products?${rangeQuery(range)}`),
  getSalesByCategory: (range: DashboardDateRange) =>
    api.get<DashboardCategorySales[]>(`${BASE_API}/sales-by-category?${rangeQuery(range)}`),
  getSalesByCity: (range: DashboardDateRange) =>
    api.get<DashboardCitySales[]>(`${BASE_API}/sales-by-city?${rangeQuery(range)}`),
};
