import { GetUserByIdUseCase } from './get-user-by-id.usecase';
import { NotFoundError } from '@/infrastructure/errors/app-errors';
import {
  createUserRepositoryMock,
  makeUserWithInclude,
} from '../shared/testing/user.test-helpers';

describe('GetUserByIdUseCase', () => {
  it('returns the user when it exists', async () => {
    const user = makeUserWithInclude({
      id: 'user-1',
      username: 'jdoe',
      email: 'jdoe@example.com',
      createdByUser: { username: 'admin' },
    });

    const repository = createUserRepositoryMock({
      getById: jest.fn().mockResolvedValue(user),
    });

    const useCase = new GetUserByIdUseCase(repository);
    const result = await useCase.execute('user-1');

    expect(repository.getById).toHaveBeenCalledWith('user-1');
    expect(result.id).toBe('user-1');
    expect(result.createdByName).toBe('admin');
  });

  it('throws NotFoundError when the user does not exist', async () => {
    const repository = createUserRepositoryMock({
      getById: jest.fn().mockResolvedValue(null),
    });

    const useCase = new GetUserByIdUseCase(repository);

    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
  });
});
