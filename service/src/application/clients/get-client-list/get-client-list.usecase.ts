import type { Client } from '@/domain/clients/client.entity';
import { IClientRepository } from '@/infrastructure/ports';

export class GetClientListUseCase {
  constructor(private readonly repository: IClientRepository) {}

  /**
   * Lists all clients, optionally restricted to active ones.
   * @param activeOnly - When true, returns only active clients.
   * @returns Clients with audit includes.
   */
  async execute(activeOnly = false): Promise<Client[]> {
    return this.repository.getAll(activeOnly);
  }
}
