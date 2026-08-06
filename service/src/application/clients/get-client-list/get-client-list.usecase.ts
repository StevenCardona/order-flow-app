import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { toClientResponse } from '../shared/client.mapper';
import { ClientResponseDTO } from '../shared/client.response';

export class GetClientListUseCase {
  constructor(private readonly repository: IClientRepository) {}

  async execute(activeOnly = false): Promise<ClientResponseDTO[]> {
    const clients = await this.repository.getAll(activeOnly);
    return clients.map(toClientResponse);
  }
}
