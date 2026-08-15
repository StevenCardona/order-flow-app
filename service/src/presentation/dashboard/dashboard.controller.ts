import { NextFunction, Request, Response } from 'express';
import { GetDashboardKpisUseCase } from '@/application/dashboard/get-dashboard-kpis/get-dashboard-kpis.usecase';
import { GetSalesByCategoryUseCase } from '@/application/dashboard/get-sales-by-category/get-sales-by-category.usecase';
import { GetSalesByCityUseCase } from '@/application/dashboard/get-sales-by-city/get-sales-by-city.usecase';
import { GetSalesOverTimeUseCase } from '@/application/dashboard/get-sales-over-time/get-sales-over-time.usecase';
import { GetStatusDistributionUseCase } from '@/application/dashboard/get-status-distribution/get-status-distribution.usecase';
import { GetTopProductsUseCase } from '@/application/dashboard/get-top-products/get-top-products.usecase';
import { toDashboardKpisResponse } from './output/dashboard-kpis.mapper';
import { toSalesByCategoryResponse } from './output/sales-by-category.mapper';
import { toSalesByCityResponse } from './output/sales-by-city.mapper';
import { toSalesOverTimeResponse } from './output/sales-over-time.mapper';
import { toStatusDistributionResponse } from './output/status-distribution.mapper';
import { toTopProductResponse } from './output/top-products.mapper';
import { dashboardRangeRequest } from './request/dashboard-range.request';

export class DashboardController {
  constructor(
    private readonly getDashboardKpisUseCase: GetDashboardKpisUseCase,
    private readonly getSalesOverTimeUseCase: GetSalesOverTimeUseCase,
    private readonly getStatusDistributionUseCase: GetStatusDistributionUseCase,
    private readonly getTopProductsUseCase: GetTopProductsUseCase,
    private readonly getSalesByCategoryUseCase: GetSalesByCategoryUseCase,
    private readonly getSalesByCityUseCase: GetSalesByCityUseCase,
  ) {}

  getKpis = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = dashboardRangeRequest(req);
      const result = await this.getDashboardKpisUseCase.execute(request);
      const data = toDashboardKpisResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getSalesOverTime = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = dashboardRangeRequest(req);
      const result = await this.getSalesOverTimeUseCase.execute(request);
      const data = toSalesOverTimeResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getStatusDistribution = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = dashboardRangeRequest(req);
      const result = await this.getStatusDistributionUseCase.execute(request);
      const data = toStatusDistributionResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getTopProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = dashboardRangeRequest(req);
      const result = await this.getTopProductsUseCase.execute(request);
      const data = result.map(toTopProductResponse);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getSalesByCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = dashboardRangeRequest(req);
      const result = await this.getSalesByCategoryUseCase.execute(request);
      const data = result.map(toSalesByCategoryResponse);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getSalesByCity = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = dashboardRangeRequest(req);
      const result = await this.getSalesByCityUseCase.execute(request);
      const data = result.map(toSalesByCityResponse);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };
}
