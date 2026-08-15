import { GetStatusDistributionUseCase } from '@/application/dashboard/get-status-distribution/get-status-distribution.usecase';
import { createDashboardRepositoryMock } from '@/application/dashboard/shared/testing/dashboard.test-helpers';

describe('GetStatusDistributionUseCase', () => {
  it('fills missing statuses with zero and sums the total', async () => {
    const repository = createDashboardRepositoryMock({
      getStatusCounts: jest.fn().mockResolvedValue([
        { status: 'pending', count: 3 },
        { status: 'delivered', count: 7 },
      ]),
    });

    const result = await new GetStatusDistributionUseCase(repository).execute({
      startDate: '2026-08-01',
      endDate: '2026-08-15',
    });

    expect(result.total).toBe(10);
    expect(result.items).toEqual([
      { status: 'pending', count: 3 },
      { status: 'processing', count: 0 },
      { status: 'shipped', count: 0 },
      { status: 'delivered', count: 7 },
      { status: 'cancelled', count: 0 },
    ]);
  });
});
