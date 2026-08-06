import { CreateUserPersistenceDTO } from '@/application/auth/users/create-user/create-user.model';
import { UpdateUserDTO } from '@/application/auth/users/update-user/update-user.model';
import { PaginationRepoParams } from '@/infrastructure/types/pagination';
import { prisma } from '@/persistence/prisma/config/prisma';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';
import { sortUser, userInclude, UserWithInclude } from './user.include';

export class UserRepository implements IUserRepository {
  async create(data: CreateUserPersistenceDTO): Promise<UserWithInclude> {
    const user = await prisma.user.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
      include: userInclude,
    });

    return user;
  }

  async update(id: string, data: UpdateUserDTO): Promise<UserWithInclude> {
    const user = await prisma.user.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: userInclude,
    });

    return user;
  }

  async markSessionStarted(id: string, at: Date): Promise<UserWithInclude> {
    return prisma.user.update({
      where: { id },
      data: {
        sessionStartedAt: at,
        sessionEndedAt: null,
        updatedAt: new Date(),
      },
      include: userInclude,
    });
  }

  async markSessionEnded(id: string, at: Date): Promise<UserWithInclude> {
    return prisma.user.update({
      where: { id },
      data: {
        sessionEndedAt: at,
        updatedAt: new Date(),
      },
      include: userInclude,
    });
  }

  async getAll(activeOnly = false): Promise<UserWithInclude[]> {
    const users = await prisma.user.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: userInclude,
      orderBy: sortUser,
    });

    return users;
  }

  async getPaginated(
    params: PaginationRepoParams<Prisma.UserWhereInput, Prisma.UserOrderByWithRelationInput>,
  ): Promise<{ data: UserWithInclude[]; total: number }> {
    const { skip, take, orderBy, where } = params;

    const [data, total] = await Promise.all([
      prisma.user.findMany({
        where,
        include: userInclude,
        orderBy,
        skip,
        take,
      }),
      prisma.user.count({ where }),
    ]);

    return { data, total };
  }

  async getByEmail(email: string): Promise<UserWithInclude | null> {
    return prisma.user.findUnique({
      where: { email },
      include: userInclude,
    });
  }

  async getByUsername(username: string): Promise<UserWithInclude | null> {
    return prisma.user.findUnique({
      where: { username },
      include: userInclude,
    });
  }

  async getByDocument(document: string): Promise<UserWithInclude | null> {
    return prisma.user.findUnique({
      where: { document },
      include: userInclude,
    });
  }

  async getById(id: string): Promise<UserWithInclude | null> {
    return prisma.user.findUnique({
      where: { id },
      include: userInclude,
    });
  }
}
