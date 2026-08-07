import { UpdateUserDTO } from '@/application/auth/users/update-user/update-user.model';
import type { UsersPaginatedCriteria } from '@/application/auth/users/get-users-paginated/get-users-paginated.model';
import type { User } from '@/domain/auth/users/user.entity';
import type { PaginationQuery } from '@/infrastructure/pagination';
import type { CreateUserPayload } from '@/persistence/repositories/auth/users/types/payload/user.payload';

export interface IUserRepository {
  create(data: CreateUserPayload): Promise<User>;
  update(id: string, data: UpdateUserDTO): Promise<User>;
  markSessionStarted(id: string, at: Date): Promise<User>;
  markSessionEnded(id: string, at: Date): Promise<User>;

  getById(id: string): Promise<User | null>;
  getByEmail(email: string): Promise<User | null>;
  getByUsername(username: string): Promise<User | null>;
  getByDocument(document: string): Promise<User | null>;
  getAll(activeOnly?: boolean): Promise<User[]>;
  getPaginated(query: PaginationQuery<UsersPaginatedCriteria>): Promise<{ data: User[]; total: number }>;
}
