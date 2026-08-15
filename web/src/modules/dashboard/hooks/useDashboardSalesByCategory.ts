import { useQuery } from '@tanstack/react-query';
import { DASHBOARD_APIS } from '../apis/DashboardApis';
import { DashboardKeys } from '../apis/DashboardKeys';
import type { DashboardDateRange } from '../types/Dashboard';

export function useDashboardSalesByCategory(range: DashboardDateRange) {
  return useQuery({
    queryKey: DashboardKeys.salesByCategory(range),
    queryFn: () => DASHBOARD_APIS.getSalesByCategory(range),
  });
}
