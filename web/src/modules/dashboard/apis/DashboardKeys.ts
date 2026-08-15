import type { DashboardDateRange } from '../types/Dashboard';

export const DashboardKeys = {
  all: ['dashboard'] as const,
  kpis: (range: DashboardDateRange) => ['dashboard', 'kpis', range] as const,
  salesOverTime: (range: DashboardDateRange) => ['dashboard', 'sales-over-time', range] as const,
  statusDistribution: (range: DashboardDateRange) =>
    ['dashboard', 'status-distribution', range] as const,
  topProducts: (range: DashboardDateRange) => ['dashboard', 'top-products', range] as const,
  salesByCategory: (range: DashboardDateRange) =>
    ['dashboard', 'sales-by-category', range] as const,
  salesByCity: (range: DashboardDateRange) => ['dashboard', 'sales-by-city', range] as const,
};
