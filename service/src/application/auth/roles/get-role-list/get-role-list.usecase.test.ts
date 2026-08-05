import { GetRoleListUseCase } from './get-role-list.usecase';
import {
  createRoleRepositoryMock,
  makeRoleWithAudit,
} from '../shared/testing/role.test-helpers';

describe('GetRoleListUseCase', () => {
  it('returns active roles mapped to the response DTO', async () => {
    const roles = [
      makeRoleWithAudit({
        id: 'role-1',
        name: 'admin',
        createdByUser: { username: 'system' },
      }),
      makeRoleWithAudit({
        id: 'role-2',
        name: 'vendedor',
        updatedByUser: { username: 'admin' },
        updatedAt: new Date('2026-02-01T00:00:00.000Z'),
      }),
    ];

    const repository = createRoleRepositoryMock({
      getAll: jest.fn().mockResolvedValue(roles),
    });

    const useCase = new GetRoleListUseCase(repository);
    const result = await useCase.execute();

    expect(repository.getAll).toHaveBeenCalledWith(true);
    expect(result).toHaveLength(2);
    expect(result[0].name).toBe('admin');
    expect(result[0].createdByName).toBe('system');
    expect(result[1].updatedByName).toBe('admin');
  });
});
