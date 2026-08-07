import { ClientGender } from '@/domain/clients/client.constants';
import {
  createClientRepositoryMock,
  makeClientWithInclude,
} from '@/application/clients/shared/testing/client.test-helpers';
import { GetClientsPaginatedUseCase } from '@/application/clients/get-clients-paginated/get-clients-paginated.usecase';

describe('GetClientsPaginatedUseCase', () => {
  it('returns a paginated result with include payloads', async () => {
    const clients = [
      makeClientWithInclude({
        id: 'client-1',
        fullName: 'Ana Pérez',
        createdByUser: { username: 'admin' },
      }),
      makeClientWithInclude({
        id: 'client-2',
        fullName: 'Luis Gómez',
      }),
    ];

    const repository = createClientRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({ data: clients, total: 12 }),
    });

    const useCase = new GetClientsPaginatedUseCase(repository);
    const result = await useCase.execute({
      page: 2,
      pageSize: 5,
      order: 'asc',
      orderBy: 'fullName',
      filters: { isActive: true, canRemarketing: true },
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      offset: 5,
      limit: 5,
      page: 2,
      pageSize: 5,
      sort: { field: 'fullName', direction: 'asc' },
      criteria: { isActive: true, canRemarketing: true },
    });
    expect(result).toEqual({
      data: clients,
      total: 12,
      page: 2,
      pageSize: 5,
      totalPages: 3,
    });
  });

  it('applies defaults, filters, searchTerm and clamps pageSize', async () => {
    const repository = createClientRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({ data: [], total: 0 }),
    });

    const useCase = new GetClientsPaginatedUseCase(repository);
    await useCase.execute({
      page: 0,
      pageSize: 500,
      orderBy: 'unknownField',
      searchTerm: '  ana  ',
      filters: {
        isActive: false,
        canRemarketing: false,
        gender: ClientGender.MALE,
        city: 'Bogotá',
      },
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      offset: 0,
      limit: 100,
      page: 1,
      pageSize: 100,
      sort: { field: 'fullName', direction: 'asc' },
      criteria: {
        isActive: false,
        canRemarketing: false,
        gender: ClientGender.MALE,
        city: 'Bogotá',
        searchTerm: '  ana  ',
      },
    });
  });

  it('orders by gender when orderBy is gender', async () => {
    const repository = createClientRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({ data: [], total: 0 }),
    });

    const useCase = new GetClientsPaginatedUseCase(repository);
    await useCase.execute({
      page: 1,
      pageSize: 10,
      order: 'desc',
      orderBy: 'gender',
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      offset: 0,
      limit: 10,
      page: 1,
      pageSize: 10,
      sort: { field: 'gender', direction: 'desc' },
      criteria: {},
    });
  });
});
