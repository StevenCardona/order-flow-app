import { GetTopProductsUseCase } from '@/application/dashboard/get-top-products/get-top-products.usecase';
import { createDashboardRepositoryMock } from '@/application/dashboard/shared/testing/dashboard.test-helpers';
import { DASHBOARD_TOP_PRODUCTS_LIMIT } from '@/domain/dashboard/dashboard.constants';

describe('GetTopProductsUseCase', () => {
  it('requests the configured top-product limit', async () => {
    const rows = [
      { productId: 'p1', name: 'Camisa', imageUrl: null, sales: '120.00' },
    ];
    const repository = createDashboardRepositoryMock({
      getTopProducts: jest.fn().mockResolvedValue(rows),
    });

    const result = await new GetTopProductsUseCase(repository).execute({
      startDate: '2026-08-01',
      endDate: '2026-08-15',
    });

    expect(repository.getTopProducts).toHaveBeenCalledWith(
      { startDate: '2026-08-01', endDate: '2026-08-15' },
      DASHBOARD_TOP_PRODUCTS_LIMIT,
    );
    expect(result).toEqual(rows);
  });
});
