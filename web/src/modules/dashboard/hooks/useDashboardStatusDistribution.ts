import { useQuery } from '@tanstack/react-query';
import { DASHBOARD_APIS } from '../apis/DashboardApis';
import { DashboardKeys } from '../apis/DashboardKeys';
import type { DashboardDateRange } from '../types/Dashboard';

export function useDashboardStatusDistribution(range: DashboardDateRange) {
  return useQuery({
    queryKey: DashboardKeys.statusDistribution(range),
    queryFn: () => DASHBOARD_APIS.getStatusDistribution(range),
  });
}
