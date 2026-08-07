import { NotFoundError } from '@/infrastructure/errors';
import type { Client } from '@/domain/clients/client.entity';
import { IClientRepository } from '@/infrastructure/ports';

export class GetClientOrdersUseCase {
  constructor(private readonly repository: IClientRepository) {}

  /**
   * Loads a client with their nested orders by id.
   * @param id - Client identifier whose orders should be included.
   * @returns Client with audit includes and nested orders.
   */
  async execute(id: string): Promise<Client> {
    const client = await this.repository.getByIdWithOrders(id);

    if (!client) {
      throw new NotFoundError('No se encontró el cliente.');
    }

    return client;
  }
}
