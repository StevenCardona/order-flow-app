import { NotFoundError } from '@/infrastructure/errors';
import type { Client } from '@/domain/clients/client.entity';
import { IClientRepository } from '@/infrastructure/ports';

export class GetClientByIdUseCase {
  constructor(private readonly repository: IClientRepository) {}

  /**
   * Loads a single client by id.
   * @param id - Client identifier to fetch.
   * @returns Client with audit includes.
   */
  async execute(id: string): Promise<Client> {
    const client = await this.repository.getById(id);

    if (!client) {
      throw new NotFoundError('No se encontró el cliente.');
    }

    return client;
  }
}
