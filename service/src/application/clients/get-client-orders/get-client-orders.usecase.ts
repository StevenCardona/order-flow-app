import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { toClientWithOrdersResponse } from '../shared/client.mapper';
import { ClientWithOrdersResponseDTO } from '../shared/client.response';

export class GetClientOrdersUseCase {
  constructor(private readonly repository: IClientRepository) {}

  async execute(id: string): Promise<ClientWithOrdersResponseDTO> {
    const client = await this.repository.getByIdWithOrders(id);

    if (!client) {
      throw new NotFoundError('No se encontró el cliente.');
    }

    return toClientWithOrdersResponse(client);
  }
}
