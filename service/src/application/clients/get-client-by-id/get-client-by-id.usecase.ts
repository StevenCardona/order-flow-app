import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { toClientResponse } from '../shared/client.mapper';
import { ClientResponseDTO } from '../shared/client.response';

export class GetClientByIdUseCase {
  constructor(private readonly repository: IClientRepository) {}

  async execute(id: string): Promise<ClientResponseDTO> {
    const client = await this.repository.getById(id);

    if (!client) {
      throw new NotFoundError('No se encontró el cliente.');
    }

    return toClientResponse(client);
  }
}
