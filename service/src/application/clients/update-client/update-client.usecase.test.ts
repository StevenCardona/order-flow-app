import { AppError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { ClientGender } from '@/persistence/types/constants/client-gender';
import {
  createClientRepositoryMock,
  makeClientWithInclude,
} from '../shared/testing/client.test-helpers';
import { UpdateClientUseCase } from './update-client.usecase';

describe('UpdateClientUseCase', () => {
  const existing = makeClientWithInclude({
    id: 'client-1',
    fullName: 'Ana Pérez',
    document: '123456',
    createdByUser: { username: 'admin' },
  });

  it('updates only provided fields', async () => {
    const updated = makeClientWithInclude({
      ...existing,
      fullName: 'Ana Actualizada',
      isActive: false,
      gender: ClientGender.FEMALE,
      updatedBy: 'user-2',
      updatedByUser: { username: 'seller' },
      updatedAt: new Date('2026-03-01T00:00:00.000Z'),
    });

    const repository = createClientRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
      update: jest.fn().mockResolvedValue(updated),
    });

    const useCase = new UpdateClientUseCase(repository);
    const result = await useCase.execute('client-1', {
      fullName: 'Ana Actualizada',
      isActive: false,
      gender: ClientGender.FEMALE,
      updatedBy: 'user-2',
    });

    expect(repository.update).toHaveBeenCalledWith('client-1', {
      fullName: 'Ana Actualizada',
      isActive: false,
      gender: ClientGender.FEMALE,
      updatedBy: 'user-2',
    });
    expect(result.fullName).toBe('Ana Actualizada');
    expect(result.isActive).toBe(false);
    expect(result.updatedByName).toBe('seller');
  });

  it('throws NotFoundError when the client does not exist', async () => {
    const repository = createClientRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new UpdateClientUseCase(repository);

    await expect(
      useCase.execute('missing', {
        fullName: 'x',
        updatedBy: 'user-2',
      }),
    ).rejects.toBeInstanceOf(NotFoundError);

    expect(repository.update).not.toHaveBeenCalled();
  });

  it('throws AppError when gender is invalid', async () => {
    const repository = createClientRepositoryMock({
      getById: jest.fn().mockResolvedValue(existing),
    });

    const useCase = new UpdateClientUseCase(repository);

    await expect(
      useCase.execute('client-1', {
        gender: 'man' as never,
        updatedBy: 'user-2',
      }),
    ).rejects.toBeInstanceOf(AppError);

    expect(repository.update).not.toHaveBeenCalled();
  });
});
