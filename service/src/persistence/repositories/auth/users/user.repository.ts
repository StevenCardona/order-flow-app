import { CreateUserPersistenceDTO } from '@/application/auth/users/create-user/create-user.model';
import { UpdateUserDTO } from '@/application/auth/users/update-user/update-user.model';
import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';
import { sortUser, userInclude, UserWithInclude } from './user.include';
import { prisma } from '@/persistence/prisma/config/prisma';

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

  async getAll(activeOnly = false): Promise<UserWithInclude[]> {
    const users = await prisma.user.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: userInclude,
      orderBy: sortUser,
    });

    return users;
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
