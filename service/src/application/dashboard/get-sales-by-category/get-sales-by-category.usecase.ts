import type { DashboardDateRange } from '@/application/dashboard/shared/dashboard-range.model';
import { assertDashboardRange, moneyToNumber } from '@/application/dashboard/shared/dashboard-range';
import type { DashboardCategorySales } from '@/domain/dashboard/dashboard.entity';
import { IDashboardRepository } from '@/infrastructure/ports';

export class GetSalesByCategoryUseCase {
  constructor(private readonly repository: IDashboardRepository) {}

  async execute(input: DashboardDateRange): Promise<DashboardCategorySales[]> {
    const range = assertDashboardRange(input);
    const rows = await this.repository.getSalesByCategory(range);
    const total = rows.reduce((sum, row) => sum + moneyToNumber(row.sales), 0);

    return rows.map((row) => ({
      ...row,
      percent: total === 0 ? 0 : (moneyToNumber(row.sales) / total) * 100,
    }));
  }
}
