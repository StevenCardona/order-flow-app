import { AppError, ConflictError } from '@/infrastructure/errors';
import { isValidGender } from '@/infrastructure/utils';
import type { Client } from '@/domain/clients/client.entity';
import { IClientRepository } from '@/infrastructure/ports';
import { CreateClientDTO } from './create-client.model';

export class CreateClientUseCase {
  constructor(private readonly repository: IClientRepository) {}

  /**
   * Creates a client after validating gender and document uniqueness.
   * @param data - Incoming create-client payload from the API.
   * @returns Persisted client with audit includes.
   */
  async execute(data: CreateClientDTO): Promise<Client> {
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
    return this.repository.create({
      ...data,
      document,
    });
  }
}
