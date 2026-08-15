import { useQuery } from '@tanstack/react-query';
import { DASHBOARD_APIS } from '../apis/DashboardApis';
import { DashboardKeys } from '../apis/DashboardKeys';
import type { DashboardDateRange } from '../types/Dashboard';

export function useDashboardSalesByCity(range: DashboardDateRange) {
  return useQuery({
    queryKey: DashboardKeys.salesByCity(range),
    queryFn: () => DASHBOARD_APIS.getSalesByCity(range),
  });
}
