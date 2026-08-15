import { AppError } from '@/infrastructure/errors';
import { ISO_DATE_PATTERN } from '@/domain/dashboard/dashboard.constants';
import type { DashboardDateRange } from './dashboard-range.model';

export function assertDashboardRange(range: DashboardDateRange): DashboardDateRange {
  const startDate = range.startDate?.trim() ?? '';
  const endDate = range.endDate?.trim() ?? '';

  if (!ISO_DATE_PATTERN.test(startDate) || !ISO_DATE_PATTERN.test(endDate)) {
    throw new AppError('Las fechas deben tener el formato YYYY-MM-DD.', 400, 'VALIDATION');
  }

  if (startDate > endDate) {
    throw new AppError('La fecha de inicio no puede ser posterior a la fecha de fin.', 400, 'VALIDATION');
  }

  return { startDate, endDate };
}

export function previousDashboardRange(range: DashboardDateRange): DashboardDateRange {
  const { startDate, endDate } = assertDashboardRange(range);
  const days = diffUtcDays(startDate, endDate) + 1;
  const previousEnd = addUtcDays(startDate, -1);
  const previousStart = addUtcDays(previousEnd, -(days - 1));
  return { startDate: previousStart, endDate: previousEnd };
}

export function changePercent(current: number, previous: number): number | null {
  if (previous === 0) {
    return null;
  }
  return ((current - previous) / previous) * 100;
}

export function moneyToNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function averageTicket(totalSales: string, orderCount: number): string {
  if (orderCount <= 0) {
    return '0.00';
  }
  return (moneyToNumber(totalSales) / orderCount).toFixed(2);
}

function utcDate(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00.000Z`);
}

function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function addUtcDays(isoDate: string, days: number): string {
  const date = utcDate(isoDate);
  date.setUTCDate(date.getUTCDate() + days);
  return toIsoDate(date);
}

function diffUtcDays(startDate: string, endDate: string): number {
  const ms = utcDate(endDate).getTime() - utcDate(startDate).getTime();
  return Math.round(ms / 86_400_000);
}
