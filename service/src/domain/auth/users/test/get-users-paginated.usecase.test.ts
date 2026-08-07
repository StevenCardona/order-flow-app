import { GetUsersPaginatedUseCase } from '@/application/auth/users/get-users-paginated/get-users-paginated.usecase';
import {
  createUserRepositoryMock,
  makeUserWithInclude,
} from '@/application/auth/users/shared/testing/user.test-helpers';

describe('GetUsersPaginatedUseCase', () => {
  it('returns a paginated result with include payloads', async () => {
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
      offset: 5,
      limit: 5,
      page: 2,
      pageSize: 5,
      sort: { field: 'username', direction: 'asc' },
      criteria: { isActive: true },
    });
    expect(result).toEqual({
      data: users,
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
      offset: 0,
      limit: 100,
      page: 1,
      pageSize: 100,
      sort: { field: 'createdAt', direction: 'desc' },
      criteria: {
        mustChangePassword: true,
        searchTerm: '  john  ',
      },
    });
  });
});
