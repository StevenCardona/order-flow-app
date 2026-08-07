import { NotFoundError } from '@/infrastructure/errors';
import {
  createShippingMethodRepositoryMock,
  makeShippingMethodWithInclude,
} from '@/application/shipping-methods/shared/testing/shipping-method.test-helpers';
import { GetShippingMethodByIdUseCase } from '@/application/shipping-methods/get-shipping-method-by-id/get-shipping-method-by-id.usecase';

describe('GetShippingMethodByIdUseCase', () => {
  it('returns the shipping method when it exists', async () => {
    const shippingMethod = makeShippingMethodWithInclude({
      id: 'ship-1',
      name: 'Servientrega estándar',
      shippingCompany: 'Servientrega',
      createdByUser: { username: 'admin' },
    });

    const repository = createShippingMethodRepositoryMock({
      getById: jest.fn().mockResolvedValue(shippingMethod),
    });

    const useCase = new GetShippingMethodByIdUseCase(repository);
    const result = await useCase.execute('ship-1');

    expect(repository.getById).toHaveBeenCalledWith('ship-1');
    expect(result).toEqual(shippingMethod);
  });

  it('throws NotFoundError when the shipping method does not exist', async () => {
    const repository = createShippingMethodRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new GetShippingMethodByIdUseCase(repository);

    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
  });
});
