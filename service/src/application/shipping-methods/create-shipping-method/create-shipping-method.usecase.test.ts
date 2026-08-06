import {
  createShippingMethodRepositoryMock,
  makeShippingMethodWithInclude,
} from '../shared/testing/shipping-method.test-helpers';
import { CreateShippingMethodUseCase } from './create-shipping-method.usecase';

describe('CreateShippingMethodUseCase', () => {
  it('creates a shipping method and maps the response', async () => {
    const created = makeShippingMethodWithInclude({
      id: 'ship-1',
      name: 'Servientrega estándar',
      price: { toString: () => '12.50' } as ReturnType<
        typeof makeShippingMethodWithInclude
      >['price'],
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
    expect(result.price).toBe('12.50');
    expect(result.shippingCompany).toBe('Servientrega');
    expect(result.isActive).toBe(true);
    expect(result.createdByName).toBe('admin');
  });
});
