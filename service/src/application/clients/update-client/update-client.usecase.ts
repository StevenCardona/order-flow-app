import { AppError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { isValidGender } from '@/infrastructure/utils';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { toClientResponse } from '../shared/client.mapper';
import { ClientResponseDTO } from '../shared/client.response';
import { UpdateClientDTO } from './update-client.model';

export class UpdateClientUseCase {
  constructor(private readonly repository: IClientRepository) {}

  /**
   * Updates a client after validating existence and gender when provided.
   * @param id - Client identifier to update.
   * @param data - Partial update payload from the API.
   * @returns Mapped client response DTO for the controller.
   */
  async execute(id: string, data: UpdateClientDTO): Promise<ClientResponseDTO> {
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
    const client = await this.repository.update(id, data);

    // Map the persisted entity to the API response DTO.
    return toClientResponse(client);
  }
}
