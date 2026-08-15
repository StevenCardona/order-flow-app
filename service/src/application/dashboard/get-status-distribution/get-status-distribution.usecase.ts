import type { DashboardDateRange } from '@/application/dashboard/shared/dashboard-range.model';
import { assertDashboardRange } from '@/application/dashboard/shared/dashboard-range';
import type { DashboardStatusDistribution } from '@/domain/dashboard/dashboard.entity';
import { ORDER_STATUS_VALUES, type OrderStatus } from '@/domain/orders/order.constants';
import { IDashboardRepository } from '@/infrastructure/ports';

export class GetStatusDistributionUseCase {
  constructor(private readonly repository: IDashboardRepository) {}

  async execute(input: DashboardDateRange): Promise<DashboardStatusDistribution> {
    const range = assertDashboardRange(input);
    const counts = await this.repository.getStatusCounts(range);
    const byStatus = new Map(counts.map((row) => [row.status, row.count]));

    const items = [...ORDER_STATUS_VALUES].map((status) => ({
      status: status as OrderStatus,
      count: byStatus.get(status as OrderStatus) ?? 0,
    }));

    return {
      total: items.reduce((sum, item) => sum + item.count, 0),
      items,
    };
  }
}
