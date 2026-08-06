import { CreateUserPersistenceDTO } from '@/application/auth/users/create-user/create-user.model';
import { UpdateUserDTO } from '@/application/auth/users/update-user/update-user.model';
import { PaginationRepoParams } from '@/infrastructure/types/pagination';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { UserWithInclude } from '@/persistence/repositories/auth/users/user.include';

export interface IUserRepository {
  create(data: CreateUserPersistenceDTO): Promise<UserWithInclude>;
  update(id: string, data: UpdateUserDTO): Promise<UserWithInclude>;
  markSessionStarted(id: string, at: Date): Promise<UserWithInclude>;
  markSessionEnded(id: string, at: Date): Promise<UserWithInclude>;

  getById(id: string): Promise<UserWithInclude | null>;
  getByEmail(email: string): Promise<UserWithInclude | null>;
  getByUsername(username: string): Promise<UserWithInclude | null>;
  getByDocument(document: string): Promise<UserWithInclude | null>;
  getAll(activeOnly?: boolean): Promise<UserWithInclude[]>;
  getPaginated(
    params: PaginationRepoParams<Prisma.UserWhereInput, Prisma.UserOrderByWithRelationInput>,
  ): Promise<{ data: UserWithInclude[]; total: number }>;
}
