import type { IDashboardRepository } from '@/infrastructure/ports';

export function createDashboardRepositoryMock(
  overrides: Partial<jest.Mocked<IDashboardRepository>> = {},
): jest.Mocked<IDashboardRepository> {
  return {
    getKpiTotals: jest.fn(),
    getSalesOverTime: jest.fn(),
    getStatusCounts: jest.fn(),
    getTopProducts: jest.fn(),
    getSalesByCategory: jest.fn(),
    getSalesByCity: jest.fn(),
    ...overrides,
  };
}
