import { GetDashboardKpisUseCase } from '@/application/dashboard/get-dashboard-kpis/get-dashboard-kpis.usecase';
import { GetSalesByCategoryUseCase } from '@/application/dashboard/get-sales-by-category/get-sales-by-category.usecase';
import { GetSalesByCityUseCase } from '@/application/dashboard/get-sales-by-city/get-sales-by-city.usecase';
import { GetSalesOverTimeUseCase } from '@/application/dashboard/get-sales-over-time/get-sales-over-time.usecase';
import { GetStatusDistributionUseCase } from '@/application/dashboard/get-status-distribution/get-status-distribution.usecase';
import { GetTopProductsUseCase } from '@/application/dashboard/get-top-products/get-top-products.usecase';
import { DashboardRepository } from '@/persistence/repositories/dashboard/dashboard.repository';
import { DashboardController } from './dashboard.controller';

const dashboardRepository = new DashboardRepository();

export const dashboardController = new DashboardController(
  new GetDashboardKpisUseCase(dashboardRepository),
  new GetSalesOverTimeUseCase(dashboardRepository),
  new GetStatusDistributionUseCase(dashboardRepository),
  new GetTopProductsUseCase(dashboardRepository),
  new GetSalesByCategoryUseCase(dashboardRepository),
  new GetSalesByCityUseCase(dashboardRepository),
);
