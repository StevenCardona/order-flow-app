import {
  createShippingMethodRepositoryMock,
  makeShippingMethodWithInclude,
} from '@/application/shipping-methods/shared/testing/shipping-method.test-helpers';
import { CreateShippingMethodUseCase } from '@/application/shipping-methods/create-shipping-method/create-shipping-method.usecase';

describe('CreateShippingMethodUseCase', () => {
  it('creates a shipping method', async () => {
    const created = makeShippingMethodWithInclude({
      id: 'ship-1',
      name: 'Servientrega estándar',
      price: '12.50',
      shippingCompany: 'Servientrega',
      createdBy: 'user-1',
      createdByUser: { username: 'admin' },
    });

    const repository = createShippingMethodRepositoryMock({
      create: jest.fn().mockResolvedValue(created),
    });

    const useCase = new CreateShippingMethodUseCase(repository);
    const result = await useCase.execute({
      name: 'Servientrega estándar',
      price: '12.50',
      shippingCompany: 'Servientrega',
      createdBy: 'user-1',
    });

    expect(repository.create).toHaveBeenCalledWith({
      name: 'Servientrega estándar',
      price: '12.50',
      shippingCompany: 'Servientrega',
      createdBy: 'user-1',
    });
    expect(result).toEqual(created);
  });
});
