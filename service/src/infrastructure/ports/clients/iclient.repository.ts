import { CreateClientDTO } from '@/application/clients/create-client/create-client.model';
import { UpdateClientDTO } from '@/application/clients/update-client/update-client.model';
import type { ClientsPaginatedCriteria } from '@/application/clients/get-clients-paginated/get-clients-paginated.model';
import type { Client } from '@/domain/clients/client.entity';
import type { PaginationQuery } from '@/infrastructure/pagination';

export interface IClientRepository {
  create(data: CreateClientDTO): Promise<Client>;
  update(id: string, data: UpdateClientDTO): Promise<Client>;

  getById(id: string): Promise<Client | null>;
  getByIdWithOrders(id: string): Promise<Client | null>;
  getByDocument(document: string): Promise<Client | null>;
  getAll(activeOnly?: boolean): Promise<Client[]>;
  getPaginated(query: PaginationQuery<ClientsPaginatedCriteria>): Promise<{ data: Client[]; total: number }>;
}
