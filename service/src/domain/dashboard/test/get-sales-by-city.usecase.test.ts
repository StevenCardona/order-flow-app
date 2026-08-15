import { GetSalesByCityUseCase } from '@/application/dashboard/get-sales-by-city/get-sales-by-city.usecase';
import { createDashboardRepositoryMock } from '@/application/dashboard/shared/testing/dashboard.test-helpers';

describe('GetSalesByCityUseCase', () => {
  it('returns city sales from the repository', async () => {
    const rows = [{ city: 'Medellín', sales: '90.00' }];
    const repository = createDashboardRepositoryMock({
      getSalesByCity: jest.fn().mockResolvedValue(rows),
    });

    const result = await new GetSalesByCityUseCase(repository).execute({
      startDate: '2026-08-01',
      endDate: '2026-08-31',
    });

    expect(result).toEqual(rows);
  });
});
