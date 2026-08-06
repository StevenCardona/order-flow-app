import { CreateRoleDTO } from '@/application/auth/roles/create-role/create-role.model';
import { UpdateRoleDTO } from '@/application/auth/roles/update-role/update-role.model';
import { IRoleRepository } from '@/persistence/types/interfaces/auth/irole.repository';
import { roleInclude, RoleWithAudit, sortRole } from '@/persistence/repositories/auth/roles/role.include';
import { prisma } from '@/persistence/prisma/config/prisma';

export class RoleRepository implements IRoleRepository {
  async create(data: CreateRoleDTO): Promise<RoleWithAudit> {
    const role = await prisma.role.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
      include: roleInclude,
    });

    return role;
  }

  async update(id: string, data: UpdateRoleDTO): Promise<RoleWithAudit> {
    const role = await prisma.role.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: roleInclude,
    });

    return role;
  }

  async getAll(activeOnly = false): Promise<RoleWithAudit[]> {
    const role = await prisma.role.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: roleInclude,
      orderBy: sortRole,
    });

    return role;
  }

  async getById(id: string): Promise<RoleWithAudit | null> {
    const role = await prisma.role.findUnique({
      where: { id },
      include: roleInclude,
    });

    return role;
  }

  async getByName(name: string): Promise<RoleWithAudit | null> {
    const role = await prisma.role.findUnique({
      where: { name },
      include: roleInclude,
    });

    return role;
  }
}
