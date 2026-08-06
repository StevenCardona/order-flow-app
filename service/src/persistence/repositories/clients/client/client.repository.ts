import { CreateClientDTO } from '@/application/clients/create-client/create-client.model';
import { UpdateClientDTO } from '@/application/clients/update-client/update-client.model';
import { IPaginateRepoParams } from '@/infrastructure/types/paginate-request';
import { prisma } from '@/persistence/prisma/config/prisma';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import {
  clientInclude,
  ClientWithInclude,
  clientWithOrdersInclude,
  ClientWithOrdersInclude,
  sortClient,
} from './client.include';

export class ClientRepository implements IClientRepository {
  async create(data: CreateClientDTO): Promise<ClientWithInclude> {
    return prisma.client.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
      include: clientInclude,
    });
  }

  async update(id: string, data: UpdateClientDTO): Promise<ClientWithInclude> {
    return prisma.client.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: clientInclude,
    });
  }

  async getById(id: string): Promise<ClientWithInclude | null> {
    return prisma.client.findUnique({
      where: { id },
      include: clientInclude,
    });
  }

  async getByIdWithOrders(id: string): Promise<ClientWithOrdersInclude | null> {
    return prisma.client.findUnique({
      where: { id },
      include: clientWithOrdersInclude,
    });
  }

  async getByDocument(document: string): Promise<ClientWithInclude | null> {
    return prisma.client.findUnique({
      where: { document },
      include: clientInclude,
    });
  }

  async getAll(activeOnly = false): Promise<ClientWithInclude[]> {
    return prisma.client.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: clientInclude,
      orderBy: sortClient,
    });
  }

  async getPaginated(
    params: IPaginateRepoParams<Prisma.ClientWhereInput, Prisma.ClientOrderByWithRelationInput>,
  ): Promise<{ data: ClientWithInclude[]; total: number }> {
    const { skip, take, orderBy, where } = params;

    const [data, total] = await Promise.all([
      prisma.client.findMany({
        where,
        include: clientInclude,
        orderBy,
        skip,
        take,
      }),
      prisma.client.count({ where }),
    ]);

    return { data, total };
  }
}
