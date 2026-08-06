import { NotFoundError } from '@/infrastructure/errors/app-errors';
import {
  createShippingMethodRepositoryMock,
  makeShippingMethodWithInclude,
} from '../shared/testing/shipping-method.test-helpers';
import { GetShippingMethodByIdUseCase } from './get-shipping-method-by-id.usecase';

describe('GetShippingMethodByIdUseCase', () => {
  it('returns the shipping method mapped to the response DTO', async () => {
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
    expect(result.id).toBe('ship-1');
    expect(result.name).toBe('Servientrega estándar');
    expect(result.createdByName).toBe('admin');
  });

  it('throws NotFoundError when the shipping method does not exist', async () => {
    const repository = createShippingMethodRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new GetShippingMethodByIdUseCase(repository);

    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
  });
});
