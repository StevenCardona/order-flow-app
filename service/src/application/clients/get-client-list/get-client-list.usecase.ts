import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { toClientResponse } from '../shared/client.mapper';
import { ClientResponseDTO } from '../shared/client.response';

export class GetClientListUseCase {
  constructor(private readonly repository: IClientRepository) {}

  /**
   * Lists all clients, optionally restricted to active ones.
   * @param activeOnly - When true, returns only active clients.
   * @returns Mapped client response DTOs for the controller.
   */
  async execute(activeOnly = false): Promise<ClientResponseDTO[]> {
    // Load clients from persistence.
    const clients = await this.repository.getAll(activeOnly);

    // Map each entity to the API response DTO.
    return clients.map(toClientResponse);
  }
}
