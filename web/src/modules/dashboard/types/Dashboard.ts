export type DashboardDateRange = {
  startDate: string;
  endDate: string;
};

export type DashboardKpis = {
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
};

export type DashboardSalesGranularity = 'hour' | 'day';

export type DashboardSalesPoint = {
  period: string;
  totalSales: string;
  deliveredSales: string;
};

export type DashboardSalesOverTime = {
  granularity: DashboardSalesGranularity;
  points: DashboardSalesPoint[];
};

export type DashboardStatusCount = {
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  count: number;
};

export type DashboardStatusDistribution = {
  total: number;
  items: DashboardStatusCount[];
};

export type DashboardTopProduct = {
  productId: string;
  name: string;
  imageUrl: string | null;
  sales: string;
};

export type DashboardCategorySales = {
  categoryId: string;
  name: string;
  sales: string;
  percent: number;
};

export type DashboardCitySales = {
  city: string;
  sales: string;
};
