import { AppError, NotFoundError } from '@/infrastructure/errors';
import { isValidGender } from '@/infrastructure/utils';
import type { Client } from '@/domain/clients/client.entity';
import { IClientRepository } from '@/infrastructure/ports';
import { UpdateClientDTO } from './update-client.model';

export class UpdateClientUseCase {
  constructor(private readonly repository: IClientRepository) {}

  /**
   * Updates a client after validating existence and gender when provided.
   * @param id - Client identifier to update.
   * @param data - Partial update payload from the API.
   * @returns Updated client with audit includes.
   */
  async execute(id: string, data: UpdateClientDTO): Promise<Client> {
    // Ensure the client exists.
    const existing = await this.repository.getById(id);
    if (!existing) {
      throw new NotFoundError('No se encontró el cliente.');
    }

    // Validate gender when provided.
    if (data.gender != null && !isValidGender(data.gender)) {
      throw new AppError('Género inválido.', 400, 'VALIDATION');
    }

    // Persist the client updates.
    return this.repository.update(id, data);
  }
}
