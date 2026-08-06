import { AppError, ConflictError } from '@/infrastructure/errors/app-errors';
import { isValidGender } from '@/infrastructure/utils';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { toClientResponse } from '../shared/client.mapper';
import { ClientResponseDTO } from '../shared/client.response';
import { CreateClientDTO } from './create-client.model';

export class CreateClientUseCase {
  constructor(private readonly repository: IClientRepository) {}

  /**
   * Creates a client after validating gender and document uniqueness.
   * @param data - Incoming create-client payload from the API.
   * @returns Mapped client response DTO for the controller.
   */
  async execute(data: CreateClientDTO): Promise<ClientResponseDTO> {
    // Validate gender when provided.
    if (data.gender != null && !isValidGender(data.gender)) {
      throw new AppError('Género inválido.', 400, 'VALIDATION');
    }

    // Normalize document and ensure it is unique when present.
    const document = data.document?.trim() || null;
    if (document) {
      const existing = await this.repository.getByDocument(document);
      if (existing) {
        throw new ConflictError(`Ya existe un cliente con el documento ${document}.`);
      }
    }

    // Persist the new client.
    const client = await this.repository.create({
      ...data,
      document,
    });

    // Map the persisted entity to the API response DTO.
    return toClientResponse(client);
  }
}
