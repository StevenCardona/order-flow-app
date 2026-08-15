import type { DashboardDateRange } from '@/application/dashboard/shared/dashboard-range.model';
import {
  assertDashboardRange,
  averageTicket,
  changePercent,
  moneyToNumber,
  previousDashboardRange,
} from '@/application/dashboard/shared/dashboard-range';
import type { DashboardKpis } from '@/domain/dashboard/dashboard.entity';
import { IDashboardRepository } from '@/infrastructure/ports';

export class GetDashboardKpisUseCase {
  constructor(private readonly repository: IDashboardRepository) {}

  async execute(input: DashboardDateRange): Promise<DashboardKpis> {
    const range = assertDashboardRange(input);
    const previous = previousDashboardRange(range);
    const [current, prior] = await Promise.all([
      this.repository.getKpiTotals(range),
      this.repository.getKpiTotals(previous),
    ]);

    const currentAverage = averageTicket(current.totalSales, current.orderCount);
    const priorAverage = averageTicket(prior.totalSales, prior.orderCount);

    return {
      totalSales: current.totalSales,
      deliveredSales: current.deliveredSales,
      orderCount: current.orderCount,
      averageTicket: currentAverage,
      pendingCount: current.pendingCount,
      inTransitCount: current.inTransitCount,
      totalSalesChangePercent: changePercent(
        moneyToNumber(current.totalSales),
        moneyToNumber(prior.totalSales),
      ),
      deliveredSalesChangePercent: changePercent(
        moneyToNumber(current.deliveredSales),
        moneyToNumber(prior.deliveredSales),
      ),
      orderCountChangePercent: changePercent(current.orderCount, prior.orderCount),
      averageTicketChangePercent: changePercent(
        moneyToNumber(currentAverage),
        moneyToNumber(priorAverage),
      ),
      pendingCountChangePercent: changePercent(current.pendingCount, prior.pendingCount),
      inTransitCountChangePercent: changePercent(current.inTransitCount, prior.inTransitCount),
    };
  }
}
