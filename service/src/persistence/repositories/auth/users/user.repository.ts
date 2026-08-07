import type { UsersPaginatedCriteria } from '@/application/auth/users/get-users-paginated/get-users-paginated.model';
import { UpdateUserDTO } from '@/application/auth/users/update-user/update-user.model';
import { User, UserToDomain } from '@/domain/auth/users/user.entity';
import type { PaginationQuery } from '@/infrastructure/pagination';
import { prisma } from '@/persistence/prisma/config/prisma';
import { IUserRepository } from '@/infrastructure/ports';
import { toUserOrderBy, toUserWhere } from './user-paginated.mapper';
import { sortUser, userInclude } from './types/include/user.include';
import type { CreateUserPayload } from './types/payload/user.payload';

export class UserRepository implements IUserRepository {
  async create(data: CreateUserPayload): Promise<User> {
    const user = await prisma.user.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
      include: userInclude,
    });

    return UserToDomain(user);
  }

  async update(id: string, data: UpdateUserDTO): Promise<User> {
    const user = await prisma.user.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: userInclude,
    });

    return UserToDomain(user);
  }

  async markSessionStarted(id: string, at: Date): Promise<User> {
    const user = await prisma.user.update({
      where: { id },
      data: {
        sessionStartedAt: at,
        sessionEndedAt: null,
        updatedAt: new Date(),
      },
      include: userInclude,
    });

    return UserToDomain(user);
  }

  async markSessionEnded(id: string, at: Date): Promise<User> {
    const user = await prisma.user.update({
      where: { id },
      data: {
        sessionEndedAt: at,
        updatedAt: new Date(),
      },
      include: userInclude,
    });

    return UserToDomain(user);
  }

  async getAll(activeOnly = false): Promise<User[]> {
    const users = await prisma.user.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: userInclude,
      orderBy: sortUser,
    });

    return users.map(UserToDomain);
  }

  async getPaginated(
    query: PaginationQuery<UsersPaginatedCriteria>,
  ): Promise<{ data: User[]; total: number }> {
    const where = toUserWhere(query.criteria);
    const orderBy = toUserOrderBy(query.sort);

    const [rows, total] = await Promise.all([
      prisma.user.findMany({
        where,
        include: userInclude,
        orderBy,
        skip: query.offset,
        take: query.limit,
      }),
      prisma.user.count({ where }),
    ]);

    return { data: rows.map(UserToDomain), total };
  }

  async getByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { email },
      include: userInclude,
    });

    return user ? UserToDomain(user) : null;
  }

  async getByUsername(username: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { username },
      include: userInclude,
    });

    return user ? UserToDomain(user) : null;
  }

  async getByDocument(document: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { document },
      include: userInclude,
    });

    return user ? UserToDomain(user) : null;
  }

  async getById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { id },
      include: userInclude,
    });

    return user ? UserToDomain(user) : null;
  }
}
