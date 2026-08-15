import { useQuery } from '@tanstack/react-query';
import { DASHBOARD_APIS } from '../apis/DashboardApis';
import { DashboardKeys } from '../apis/DashboardKeys';
import type { DashboardDateRange } from '../types/Dashboard';

export function useDashboardKpis(range: DashboardDateRange) {
  return useQuery({
    queryKey: DashboardKeys.kpis(range),
    queryFn: () => DASHBOARD_APIS.getKpis(range),
  });
}
