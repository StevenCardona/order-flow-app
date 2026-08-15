import type { DashboardDateRange } from '@/application/dashboard/shared/dashboard-range.model';
import { assertDashboardRange } from '@/application/dashboard/shared/dashboard-range';
import type { DashboardCitySales } from '@/domain/dashboard/dashboard.entity';
import { IDashboardRepository } from '@/infrastructure/ports';

export class GetSalesByCityUseCase {
  constructor(private readonly repository: IDashboardRepository) {}

  async execute(input: DashboardDateRange): Promise<DashboardCitySales[]> {
    const range = assertDashboardRange(input);
    return this.repository.getSalesByCity(range);
  }
}
