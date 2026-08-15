import type { DashboardDateRange } from '@/application/dashboard/shared/dashboard-range.model';
import { assertDashboardRange } from '@/application/dashboard/shared/dashboard-range';
import { DASHBOARD_TOP_PRODUCTS_LIMIT } from '@/domain/dashboard/dashboard.constants';
import type { DashboardTopProduct } from '@/domain/dashboard/dashboard.entity';
import { IDashboardRepository } from '@/infrastructure/ports';

export class GetTopProductsUseCase {
  constructor(private readonly repository: IDashboardRepository) {}

  async execute(input: DashboardDateRange): Promise<DashboardTopProduct[]> {
    const range = assertDashboardRange(input);
    return this.repository.getTopProducts(range, DASHBOARD_TOP_PRODUCTS_LIMIT);
  }
}
