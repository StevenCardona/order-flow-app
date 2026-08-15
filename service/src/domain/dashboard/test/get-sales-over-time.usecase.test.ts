import { GetSalesOverTimeUseCase } from '@/application/dashboard/get-sales-over-time/get-sales-over-time.usecase';
import { createDashboardRepositoryMock } from '@/application/dashboard/shared/testing/dashboard.test-helpers';

describe('GetSalesOverTimeUseCase', () => {
  it('uses hourly granularity for a single day', async () => {
    const points = [{ period: '2026-08-15T00:00:00', totalSales: '10.00', deliveredSales: '0.00' }];
    const repository = createDashboardRepositoryMock({
      getSalesOverTime: jest.fn().mockResolvedValue(points),
    });

    const result = await new GetSalesOverTimeUseCase(repository).execute({
      startDate: '2026-08-15',
      endDate: '2026-08-15',
    });

    expect(repository.getSalesOverTime).toHaveBeenCalledWith(
      { startDate: '2026-08-15', endDate: '2026-08-15' },
      'hour',
    );
    expect(result.granularity).toBe('hour');
    expect(result.points).toEqual(points);
  });

  it('uses daily granularity for multi-day ranges', async () => {
    const repository = createDashboardRepositoryMock({
      getSalesOverTime: jest.fn().mockResolvedValue([]),
    });

    const result = await new GetSalesOverTimeUseCase(repository).execute({
      startDate: '2026-08-01',
      endDate: '2026-08-15',
    });

    expect(repository.getSalesOverTime).toHaveBeenCalledWith(
      { startDate: '2026-08-01', endDate: '2026-08-15' },
      'day',
    );
    expect(result.granularity).toBe('day');
  });
});
