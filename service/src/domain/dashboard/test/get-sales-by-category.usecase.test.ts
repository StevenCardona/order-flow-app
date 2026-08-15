import { GetSalesByCategoryUseCase } from '@/application/dashboard/get-sales-by-category/get-sales-by-category.usecase';
import { createDashboardRepositoryMock } from '@/application/dashboard/shared/testing/dashboard.test-helpers';

describe('GetSalesByCategoryUseCase', () => {
  it('adds percent share of total sales', async () => {
    const repository = createDashboardRepositoryMock({
      getSalesByCategory: jest.fn().mockResolvedValue([
        { categoryId: 'c1', name: 'Ropa', sales: '60.00' },
        { categoryId: 'c2', name: 'Hogar', sales: '40.00' },
      ]),
    });

    const result = await new GetSalesByCategoryUseCase(repository).execute({
      startDate: '2026-08-01',
      endDate: '2026-08-31',
    });

    expect(result[0].percent).toBe(60);
    expect(result[1].percent).toBe(40);
  });
});
