import { Request } from 'express';
import type { DashboardDateRange } from '@/application/dashboard/shared/dashboard-range.model';
import { assertDashboardRange } from '@/application/dashboard/shared/dashboard-range';
import { AppError } from '@/infrastructure/errors';

function queryString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

export function dashboardRangeRequest(req: Request): DashboardDateRange {
  const startDate = queryString(req.query.startDate);
  const endDate = queryString(req.query.endDate);

  if (!startDate || !endDate) {
    throw new AppError('Los parámetros startDate y endDate son obligatorios.', 400, 'VALIDATION');
  }

  return assertDashboardRange({ startDate, endDate });
}
