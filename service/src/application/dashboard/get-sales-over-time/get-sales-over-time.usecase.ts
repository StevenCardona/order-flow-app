import type { DashboardDateRange } from '@/application/dashboard/shared/dashboard-range.model';
import { assertDashboardRange } from '@/application/dashboard/shared/dashboard-range';
import type { DashboardSalesOverTime } from '@/domain/dashboard/dashboard.entity';
import { IDashboardRepository } from '@/infrastructure/ports';

export class GetSalesOverTimeUseCase {
  constructor(private readonly repository: IDashboardRepository) {}

  async execute(input: DashboardDateRange): Promise<DashboardSalesOverTime> {
    const range = assertDashboardRange(input);
    const granularity = range.startDate === range.endDate ? 'hour' : 'day';
    const points = await this.repository.getSalesOverTime(range, granularity);
    return { granularity, points };
  }
}
