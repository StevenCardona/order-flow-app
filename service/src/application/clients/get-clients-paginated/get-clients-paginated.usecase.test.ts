import { ClientGender } from '@/persistence/types/constants/client-gender';
import {
  createClientRepositoryMock,
  makeClientWithInclude,
} from '../shared/testing/client.test-helpers';
import { GetClientsPaginatedUseCase } from './get-clients-paginated.usecase';

describe('GetClientsPaginatedUseCase', () => {
  it('returns a paginated result mapped to response DTOs', async () => {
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
      skip: 5,
      take: 5,
      orderBy: { fullName: 'asc' },
      where: { isActive: true, canRemarketing: true },
    });
    expect(result).toEqual({
      data: [
        expect.objectContaining({ id: 'client-1', fullName: 'Ana Pérez', createdByName: 'admin' }),
        expect.objectContaining({ id: 'client-2', fullName: 'Luis Gómez' }),
      ],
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
      skip: 0,
      take: 100,
      orderBy: { fullName: 'asc' },
      where: {
        isActive: false,
        canRemarketing: false,
        gender: ClientGender.MALE,
        city: { equals: 'Bogotá', mode: 'insensitive' },
        OR: [
          { fullName: { contains: 'ana', mode: 'insensitive' } },
          { document: { contains: 'ana', mode: 'insensitive' } },
          { email: { contains: 'ana', mode: 'insensitive' } },
        ],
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
      skip: 0,
      take: 10,
      orderBy: { gender: 'desc' },
      where: undefined,
    });
  });
});
