import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { toClientWithOrdersResponse } from '../shared/client.mapper';
import { ClientWithOrdersResponseDTO } from '../shared/client.response';

export class GetClientOrdersUseCase {
  constructor(private readonly repository: IClientRepository) {}

  /**
   * Loads a client with their nested orders by id.
   * @param id - Client identifier whose orders should be included.
   * @returns Mapped client-with-orders response DTO for the controller.
   */
  async execute(id: string): Promise<ClientWithOrdersResponseDTO> {
    // Load the client including nested orders.
    const client = await this.repository.getByIdWithOrders(id);

    if (!client) {
      throw new NotFoundError('No se encontró el cliente.');
    }

    // Map the client and nested orders to the API response DTO.
    return toClientWithOrdersResponse(client);
  }
}
