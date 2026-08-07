import { CreateRoleDTO } from '@/application/auth/roles/create-role/create-role.model';
import { UpdateRoleDTO } from '@/application/auth/roles/update-role/update-role.model';
import { Role, RoleToDomain } from '@/domain/auth/roles/role.entity';
import { IRoleRepository } from '@/infrastructure/ports';
import { roleInclude, sortRole } from './types/include/role.include';
import { prisma } from '@/persistence/prisma/config/prisma';

export class RoleRepository implements IRoleRepository {
  async create(data: CreateRoleDTO): Promise<Role> {
    const role = await prisma.role.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
      include: roleInclude,
    });

    return RoleToDomain(role);
  }

  async update(id: string, data: UpdateRoleDTO): Promise<Role> {
    const role = await prisma.role.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: roleInclude,
    });

    return RoleToDomain(role);
  }

  async getAll(activeOnly = false): Promise<Role[]> {
    const roles = await prisma.role.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: roleInclude,
      orderBy: sortRole,
    });

    return roles.map(RoleToDomain);
  }

  async getById(id: string): Promise<Role | null> {
    const role = await prisma.role.findUnique({
      where: { id },
      include: roleInclude,
    });

    return role ? RoleToDomain(role) : null;
  }

  async getByName(name: string): Promise<Role | null> {
    const role = await prisma.role.findUnique({
      where: { name },
      include: roleInclude,
    });

    return role ? RoleToDomain(role) : null;
  }
}
