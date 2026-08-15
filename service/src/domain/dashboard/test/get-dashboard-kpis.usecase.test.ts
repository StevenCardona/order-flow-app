import { AppError } from '@/infrastructure/errors';
import { GetDashboardKpisUseCase } from '@/application/dashboard/get-dashboard-kpis/get-dashboard-kpis.usecase';
import { createDashboardRepositoryMock } from '@/application/dashboard/shared/testing/dashboard.test-helpers';

describe('GetDashboardKpisUseCase', () => {
  it('computes average ticket and change percents against the previous range', async () => {
    const repository = createDashboardRepositoryMock({
      getKpiTotals: jest
        .fn()
        .mockResolvedValueOnce({
          totalSales: '200.00',
          deliveredSales: '100.00',
          orderCount: 4,
          pendingCount: 1,
          inTransitCount: 2,
        })
        .mockResolvedValueOnce({
          totalSales: '100.00',
          deliveredSales: '50.00',
          orderCount: 2,
          pendingCount: 2,
          inTransitCount: 1,
        }),
    });

    const result = await new GetDashboardKpisUseCase(repository).execute({
      startDate: '2026-08-10',
      endDate: '2026-08-15',
    });

    expect(repository.getKpiTotals).toHaveBeenNthCalledWith(1, {
      startDate: '2026-08-10',
      endDate: '2026-08-15',
    });
    expect(repository.getKpiTotals).toHaveBeenNthCalledWith(2, {
      startDate: '2026-08-04',
      endDate: '2026-08-09',
    });
    expect(result.averageTicket).toBe('50.00');
    expect(result.totalSalesChangePercent).toBe(100);
    expect(result.orderCountChangePercent).toBe(100);
    expect(result.pendingCountChangePercent).toBe(-50);
  });

  it('returns null change percents when the previous period is zero', async () => {
    const repository = createDashboardRepositoryMock({
      getKpiTotals: jest
        .fn()
        .mockResolvedValueOnce({
          totalSales: '80.00',
          deliveredSales: '0.00',
          orderCount: 2,
          pendingCount: 0,
          inTransitCount: 0,
        })
        .mockResolvedValueOnce({
          totalSales: '0.00',
          deliveredSales: '0.00',
          orderCount: 0,
          pendingCount: 0,
          inTransitCount: 0,
        }),
    });

    const result = await new GetDashboardKpisUseCase(repository).execute({
      startDate: '2026-08-15',
      endDate: '2026-08-15',
    });

    expect(result.totalSalesChangePercent).toBeNull();
    expect(result.orderCountChangePercent).toBeNull();
    expect(result.averageTicket).toBe('40.00');
  });

  it('throws when the date range is invalid', async () => {
    const useCase = new GetDashboardKpisUseCase(createDashboardRepositoryMock());
    await expect(
      useCase.execute({ startDate: '2026-08-15', endDate: '2026-08-01' }),
    ).rejects.toBeInstanceOf(AppError);
  });
});
