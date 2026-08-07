import type { ClientsPaginatedCriteria } from '@/application/clients/get-clients-paginated/get-clients-paginated.model';
import { CreateClientDTO } from '@/application/clients/create-client/create-client.model';
import { UpdateClientDTO } from '@/application/clients/update-client/update-client.model';
import { Client, ClientToDomain } from '@/domain/clients/client.entity';
import type { PaginationQuery } from '@/infrastructure/pagination';
import { prisma } from '@/persistence/prisma/config/prisma';
import { IClientRepository } from '@/infrastructure/ports';
import { toClientOrderBy, toClientWhere } from './client-paginated.mapper';
import { clientInclude, clientWithOrdersInclude, sortClient } from './types/include/client.include';

export class ClientRepository implements IClientRepository {
  async create(data: CreateClientDTO): Promise<Client> {
    const client = await prisma.client.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
      include: clientInclude,
    });

    return ClientToDomain(client);
  }

  async update(id: string, data: UpdateClientDTO): Promise<Client> {
    const client = await prisma.client.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: clientInclude,
    });

    return ClientToDomain(client);
  }

  async getById(id: string): Promise<Client | null> {
    const client = await prisma.client.findUnique({
      where: { id },
      include: clientInclude,
    });

    return client ? ClientToDomain(client) : null;
  }

  async getByIdWithOrders(id: string): Promise<Client | null> {
    const client = await prisma.client.findUnique({
      where: { id },
      include: clientWithOrdersInclude,
    });

    return client ? ClientToDomain(client) : null;
  }

  async getByDocument(document: string): Promise<Client | null> {
    const client = await prisma.client.findUnique({
      where: { document },
      include: clientInclude,
    });

    return client ? ClientToDomain(client) : null;
  }

  async getAll(activeOnly = false): Promise<Client[]> {
    const clients = await prisma.client.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: clientInclude,
      orderBy: sortClient,
    });

    return clients.map(ClientToDomain);
  }

  async getPaginated(
    query: PaginationQuery<ClientsPaginatedCriteria>,
  ): Promise<{ data: Client[]; total: number }> {
    const where = toClientWhere(query.criteria);
    const orderBy = toClientOrderBy(query.sort);

    const [rows, total] = await Promise.all([
      prisma.client.findMany({
        where,
        include: clientInclude,
        orderBy,
        skip: query.offset,
        take: query.limit,
      }),
      prisma.client.count({ where }),
    ]);

    return { data: rows.map(ClientToDomain), total };
  }
}
