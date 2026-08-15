import { useState } from 'react';
import type { DashboardDateRange } from '../types/Dashboard';
import { defaultDashboardRange } from '../utils/date-range-presets';

export function useDashboardDateRange() {
  const [range, setRange] = useState<DashboardDateRange>(defaultDashboardRange);
  return { range, setRange };
}
