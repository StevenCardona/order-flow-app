import {
  createShippingMethodRepositoryMock,
  makeShippingMethodWithInclude,
} from '@/application/shipping-methods/shared/testing/shipping-method.test-helpers';
import { GetShippingMethodListUseCase } from '@/application/shipping-methods/get-shipping-method-list/get-shipping-method-list.usecase';

describe('GetShippingMethodListUseCase', () => {
  it('returns shipping methods from the repository', async () => {
    const shippingMethods = [
      makeShippingMethodWithInclude({
        id: 'ship-1',
        name: 'Servientrega estándar',
        shippingCompany: 'Servientrega',
        createdByUser: { username: 'admin' },
      }),
      makeShippingMethodWithInclude({
        id: 'ship-2',
        name: 'Local',
        isActive: false,
        updatedByUser: { username: 'admin' },
        updatedAt: new Date('2026-02-01T00:00:00.000Z'),
      }),
    ];

    const repository = createShippingMethodRepositoryMock({
      getAll: jest.fn().mockResolvedValue(shippingMethods),
    });

    const useCase = new GetShippingMethodListUseCase(repository);
    const result = await useCase.execute();

    expect(repository.getAll).toHaveBeenCalledWith(false);
    expect(result).toEqual(shippingMethods);
  });

  it('passes activeOnly=true to the repository', async () => {
    const repository = createShippingMethodRepositoryMock({
      getAll: jest.fn().mockResolvedValue([]),
    });

    const useCase = new GetShippingMethodListUseCase(repository);
    await useCase.execute(true);

    expect(repository.getAll).toHaveBeenCalledWith(true);
  });
});
