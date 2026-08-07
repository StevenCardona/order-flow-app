import { LogoutUseCase } from '@/application/auth/users/logout/logout.usecase';
import { NotFoundError } from '@/infrastructure/errors';
import {
  createUserRepositoryMock,
  makeUserWithInclude,
} from '@/application/auth/users/shared/testing/user.test-helpers';

jest.mock('@/application/auth/users/shared/user-session.events', () => ({
  notifySellerSessionStarted: jest.fn(),
  notifySellerSessionEnded: jest.fn(),
}));

import { notifySellerSessionEnded } from '@/application/auth/users/shared/user-session.events';

describe('LogoutUseCase', () => {
  const user = makeUserWithInclude({
    id: 'user-1',
    username: 'jdoe',
    email: 'jdoe@example.com',
    fullName: 'John Doe',
    role: { name: 'vendedor' },
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('marks session ended and notifies when the user exists', async () => {
    const repository = createUserRepositoryMock({
      getById: jest.fn().mockResolvedValue(user),
      markSessionEnded: jest.fn().mockResolvedValue(user),
    });

    const useCase = new LogoutUseCase(repository);
    await useCase.execute('user-1');

    expect(repository.getById).toHaveBeenCalledWith('user-1');
    expect(repository.markSessionEnded).toHaveBeenCalledWith('user-1', expect.any(Date));
    expect(notifySellerSessionEnded).toHaveBeenCalledWith(user, expect.any(Date));
  });

  it('throws NotFoundError when the user does not exist', async () => {
    const repository = createUserRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new LogoutUseCase(repository);

    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
    expect(repository.markSessionEnded).not.toHaveBeenCalled();
    expect(notifySellerSessionEnded).not.toHaveBeenCalled();
  });
});
