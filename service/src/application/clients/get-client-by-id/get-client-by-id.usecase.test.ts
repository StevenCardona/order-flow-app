import { NotFoundError } from '@/infrastructure/errors/app-errors';
import {
  createClientRepositoryMock,
  makeClientWithInclude,
} from '../shared/testing/client.test-helpers';
import { GetClientByIdUseCase } from './get-client-by-id.usecase';

describe('GetClientByIdUseCase', () => {
  it('returns the mapped client when found', async () => {
    const client = makeClientWithInclude({
      id: 'client-1',
      fullName: 'Ana Pérez',
      createdByUser: { username: 'admin' },
    });

    const repository = createClientRepositoryMock({
      getById: jest.fn().mockResolvedValue(client),
    });

    const useCase = new GetClientByIdUseCase(repository);
    const result = await useCase.execute('client-1');

    expect(repository.getById).toHaveBeenCalledWith('client-1');
    expect(result).toEqual(
      expect.objectContaining({
        id: 'client-1',
        fullName: 'Ana Pérez',
        createdByName: 'admin',
      }),
    );
  });

  it('throws NotFoundError when the client does not exist', async () => {
    const repository = createClientRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new GetClientByIdUseCase(repository);

    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
  });
});
