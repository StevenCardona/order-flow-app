import { CreateClientDTO } from '@/application/clients/create-client/create-client.model';
import { UpdateClientDTO } from '@/application/clients/update-client/update-client.model';
import { IPaginateRepoParams } from '@/infrastructure/types/paginate-request';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import {
  ClientWithInclude,
  ClientWithOrdersInclude,
} from '@/persistence/repositories/clients/client/client.include';

export interface IClientRepository {
  create(data: CreateClientDTO): Promise<ClientWithInclude>;
  update(id: string, data: UpdateClientDTO): Promise<ClientWithInclude>;

  getById(id: string): Promise<ClientWithInclude | null>;
  getByIdWithOrders(id: string): Promise<ClientWithOrdersInclude | null>;
  getByDocument(document: string): Promise<ClientWithInclude | null>;
  getAll(activeOnly?: boolean): Promise<ClientWithInclude[]>;
  getPaginated(
    params: IPaginateRepoParams<Prisma.ClientWhereInput, Prisma.ClientOrderByWithRelationInput>,
  ): Promise<{ data: ClientWithInclude[]; total: number }>;
}
