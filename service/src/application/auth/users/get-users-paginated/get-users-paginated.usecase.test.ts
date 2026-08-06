import { GetUsersPaginatedUseCase } from './get-users-paginated.usecase';
import {
  createUserRepositoryMock,
  makeUserWithInclude,
} from '../shared/testing/user.test-helpers';

describe('GetUsersPaginatedUseCase', () => {
  it('returns a paginated result mapped to response DTOs', async () => {
    const users = [
      makeUserWithInclude({
        id: 'user-1',
        username: 'alice',
        email: 'alice@example.com',
        createdByUser: { username: 'admin' },
      }),
      makeUserWithInclude({
        id: 'user-2',
        username: 'bob',
        email: 'bob@example.com',
      }),
    ];

    const repository = createUserRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({ data: users, total: 12 }),
    });

    const useCase = new GetUsersPaginatedUseCase(repository);
    const result = await useCase.execute({
      page: 2,
      pageSize: 5,
      order: 'asc',
      orderBy: 'username',
      filters: { isActive: true },
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      skip: 5,
      take: 5,
      orderBy: { username: 'asc' },
      where: { isActive: true },
    });
    expect(result).toEqual({
      data: [
        expect.objectContaining({ id: 'user-1', username: 'alice', createdByName: 'admin' }),
        expect.objectContaining({ id: 'user-2', username: 'bob' }),
      ],
      total: 12,
      page: 2,
      pageSize: 5,
      totalPages: 3,
    });
  });

  it('applies defaults, filters, searchTerm and clamps pageSize', async () => {
    const repository = createUserRepositoryMock({
      getPaginated: jest.fn().mockResolvedValue({ data: [], total: 0 }),
    });

    const useCase = new GetUsersPaginatedUseCase(repository);
    await useCase.execute({
      page: 0,
      pageSize: 500,
      orderBy: 'unknownField',
      searchTerm: '  john  ',
      filters: { mustChangePassword: true },
    });

    expect(repository.getPaginated).toHaveBeenCalledWith({
      skip: 0,
      take: 100,
      orderBy: { createdAt: 'desc' },
      where: {
        mustChangePassword: true,
        OR: [
          { username: { contains: 'john', mode: 'insensitive' } },
          { email: { contains: 'john', mode: 'insensitive' } },
          { fullName: { contains: 'john', mode: 'insensitive' } },
          { document: { contains: 'john', mode: 'insensitive' } },
        ],
      },
    });
  });
});
