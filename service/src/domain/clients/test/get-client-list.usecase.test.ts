import {
  createClientRepositoryMock,
  makeClientWithInclude,
} from '@/application/clients/shared/testing/client.test-helpers';
import { GetClientListUseCase } from '@/application/clients/get-client-list/get-client-list.usecase';

describe('GetClientListUseCase', () => {
  it('returns all clients with include payloads by default', async () => {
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
    expect(result).toEqual(clients);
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
