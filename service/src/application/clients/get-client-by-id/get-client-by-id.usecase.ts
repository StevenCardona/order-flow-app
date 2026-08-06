import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { toClientResponse } from '../shared/client.mapper';
import { ClientResponseDTO } from '../shared/client.response';

export class GetClientByIdUseCase {
  constructor(private readonly repository: IClientRepository) {}

  /**
   * Loads a single client by id.
   * @param id - Client identifier to fetch.
   * @returns Mapped client response DTO for the controller.
   */
  async execute(id: string): Promise<ClientResponseDTO> {
    // Load the client by id.
    const client = await this.repository.getById(id);

    if (!client) {
      throw new NotFoundError('No se encontró el cliente.');
    }

    // Map the entity to the API response DTO.
    return toClientResponse(client);
  }
}
