import type { OrderStatus } from '@/domain/orders/order.constants';

export type DashboardSalesGranularity = 'hour' | 'day';

export interface DashboardKpiTotals {
  totalSales: string;
  deliveredSales: string;
  orderCount: number;
  pendingCount: number;
  inTransitCount: number;
}

export interface DashboardKpis {
  totalSales: string;
  deliveredSales: string;
  orderCount: number;
  averageTicket: string;
  pendingCount: number;
  inTransitCount: number;
  totalSalesChangePercent: number | null;
  deliveredSalesChangePercent: number | null;
  orderCountChangePercent: number | null;
  averageTicketChangePercent: number | null;
  pendingCountChangePercent: number | null;
  inTransitCountChangePercent: number | null;
}

export interface DashboardSalesPoint {
  period: string;
  totalSales: string;
  deliveredSales: string;
}

export interface DashboardSalesOverTime {
  granularity: DashboardSalesGranularity;
  points: DashboardSalesPoint[];
}

export interface DashboardStatusCount {
  status: OrderStatus;
  count: number;
}

export interface DashboardStatusDistribution {
  total: number;
  items: DashboardStatusCount[];
}

export interface DashboardTopProduct {
  productId: string;
  name: string;
  imageUrl: string | null;
  sales: string;
}

export interface DashboardCategorySales {
  categoryId: string;
  name: string;
  sales: string;
  percent: number;
}

export interface DashboardCitySales {
  city: string;
  sales: string;
}
