import { NotFoundError } from '@/infrastructure/errors/app-errors';
import {
  createShippingMethodRepositoryMock,
  makeShippingMethodWithInclude,
} from '../shared/testing/shipping-method.test-helpers';
import { UpdateShippingMethodUseCase } from './update-shipping-method.usecase';

describe('UpdateShippingMethodUseCase', () => {
  const existing = makeShippingMethodWithInclude({
    id: 'ship-1',
    name: 'Servientrega estándar',
    shippingCompany: 'Servientrega',
    createdByUser: { username: 'admin' },
  });

  it('updates only provided fields', async () => {
    const updated = makeShippingMethodWithInclude({
      ...existing,
      name: 'Servientrega express',
      isActive: false,
      updatedBy: 'user-2',
      updatedByUser: { username: 'editor' },
      updatedAt: new Date('2026-03-01T00:00:00.000Z'),
    });

    const repository = createShippingMethodRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      update: jest.fn().mockResolvedValue(updated),
    });

    const useCase = new UpdateShippingMethodUseCase(repository);
    const result = await useCase.execute('ship-1', {
      name: 'Servientrega express',
      isActive: false,
      updatedBy: 'user-2',
    });

    expect(repository.update).toHaveBeenCalledWith('ship-1', {
      name: 'Servientrega express',
      isActive: false,
      updatedBy: 'user-2',
    });
    expect(result.name).toBe('Servientrega express');
    expect(result.isActive).toBe(false);
    expect(result.shippingCompany).toBe('Servientrega');
    expect(result.updatedByName).toBe('editor');
  });

  it('throws NotFoundError when the shipping method does not exist', async () => {
    const repository = createShippingMethodRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new UpdateShippingMethodUseCase(repository);

    await expect(
      useCase.execute('missing', {
        name: 'x',
        updatedBy: 'user-2',
      }),
    ).rejects.toBeInstanceOf(NotFoundError);

    expect(repository.update).not.toHaveBeenCalled();
  });
});
