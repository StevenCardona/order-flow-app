import {
  createClientRepositoryMock,
  makeClientWithInclude,
} from '../shared/testing/client.test-helpers';
import { GetClientListUseCase } from './get-client-list.usecase';

describe('GetClientListUseCase', () => {
  it('returns all clients mapped to response DTOs by default', async () => {
    const clients = [
      makeClientWithInclude({
        id: 'client-1',
        fullName: 'Ana Pérez',
        createdByUser: { username: 'admin' },
      }),
      makeClientWithInclude({
        id: 'client-2',
        fullName: 'Luis Gómez',
        city: 'Medellín',
      }),
    ];

    const repository = createClientRepositoryMock({
      getAll: jest.fn().mockResolvedValue(clients),
    });

    const useCase = new GetClientListUseCase(repository);
    const result = await useCase.execute();

    expect(repository.getAll).toHaveBeenCalledWith(false);
    expect(result).toHaveLength(2);
    expect(result[0].fullName).toBe('Ana Pérez');
    expect(result[0].createdByName).toBe('admin');
    expect(result[1].city).toBe('Medellín');
  });

  it('passes activeOnly=true to the repository', async () => {
    const repository = createClientRepositoryMock({
      getAll: jest.fn().mockResolvedValue([]),
    });

    const useCase = new GetClientListUseCase(repository);
    await useCase.execute(true);

    expect(repository.getAll).toHaveBeenCalledWith(true);
  });
});
