import { AppError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { isValidGender } from '@/infrastructure/utils';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { toClientResponse } from '../shared/client.mapper';
import { ClientResponseDTO } from '../shared/client.response';
import { UpdateClientDTO } from './update-client.model';

export class UpdateClientUseCase {
  constructor(private readonly repository: IClientRepository) {}

  async execute(id: string, data: UpdateClientDTO): Promise<ClientResponseDTO> {
    const existing = await this.repository.getById(id);
    if (!existing) {
      throw new NotFoundError('No se encontró el cliente.');
    }

    if (data.gender != null && !isValidGender(data.gender)) {
      throw new AppError('Género inválido.', 400, 'VALIDATION');
    }

    const client = await this.repository.update(id, data);
    return toClientResponse(client);
  }
}
