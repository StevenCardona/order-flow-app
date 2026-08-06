import { AppError, ConflictError } from '@/infrastructure/errors/app-errors';
import { ClientGender } from '@/persistence/types/constants/client-gender';
import {
  createClientRepositoryMock,
  makeClientWithInclude,
} from '../shared/testing/client.test-helpers';
import { CreateClientUseCase } from './create-client.usecase';

describe('CreateClientUseCase', () => {
  it('creates a client when document is available', async () => {
    const created = makeClientWithInclude({
      id: 'client-1',
      fullName: 'Ana Pérez',
      document: '123456',
      gender: ClientGender.FEMALE,
      city: 'Bogotá',
      createdByUser: { username: 'admin' },
    });

    const repository = createClientRepositoryMock({
      getByDocument: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockResolvedValue(created),
    });

    const useCase = new CreateClientUseCase(repository);
    const result = await useCase.execute({
      fullName: 'Ana Pérez',
      document: '123456',
      gender: ClientGender.FEMALE,
      city: 'Bogotá',
      createdBy: 'user-1',
    });

    expect(repository.create).toHaveBeenCalledWith({
      fullName: 'Ana Pérez',
      document: '123456',
      gender: ClientGender.FEMALE,
      city: 'Bogotá',
      createdBy: 'user-1',
    });
    expect(result.fullName).toBe('Ana Pérez');
    expect(result.createdByName).toBe('admin');
  });

  it('throws ConflictError when document already exists', async () => {
    const repository = createClientRepositoryMock({
      getByDocument: jest.fn().mockResolvedValue(
        makeClientWithInclude({ id: 'other', fullName: 'Otro', document: '123456' }),
      ),
    });

    const useCase = new CreateClientUseCase(repository);

    await expect(
      useCase.execute({
        fullName: 'Ana Pérez',
        document: '123456',
        createdBy: 'user-1',
      }),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(repository.create).not.toHaveBeenCalled();
  });

  it('throws AppError when gender is invalid', async () => {
    const repository = createClientRepositoryMock();
    const useCase = new CreateClientUseCase(repository);

    await expect(
      useCase.execute({
        fullName: 'Ana Pérez',
        gender: 'invalid' as never,
        createdBy: 'user-1',
      }),
    ).rejects.toBeInstanceOf(AppError);

    expect(repository.create).not.toHaveBeenCalled();
  });

  it('skips document lookup when document is empty', async () => {
    const created = makeClientWithInclude({ id: 'client-1', fullName: 'Ana Pérez' });
    const repository = createClientRepositoryMock({
      create: jest.fn().mockResolvedValue(created),
    });

    const useCase = new CreateClientUseCase(repository);
    await useCase.execute({
      fullName: 'Ana Pérez',
      document: '   ',
      createdBy: 'user-1',
    });

    expect(repository.getByDocument).not.toHaveBeenCalled();
    expect(repository.create).toHaveBeenCalledWith(
      expect.objectContaining({ document: null }),
    );
  });
});
