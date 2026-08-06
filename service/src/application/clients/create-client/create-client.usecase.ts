import { AppError, ConflictError } from '@/infrastructure/errors/app-errors';
import { isValidGender } from '@/infrastructure/utils';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { toClientResponse } from '../shared/client.mapper';
import { ClientResponseDTO } from '../shared/client.response';
import { CreateClientDTO } from './create-client.model';

export class CreateClientUseCase {
  constructor(private readonly repository: IClientRepository) {}

  async execute(data: CreateClientDTO): Promise<ClientResponseDTO> {
    if (data.gender != null && !isValidGender(data.gender)) {
      throw new AppError('Género inválido.', 400, 'VALIDATION');
    }

    const document = data.document?.trim() || null;
    if (document) {
      const existing = await this.repository.getByDocument(document);
      if (existing) {
        throw new ConflictError(`Ya existe un cliente con el documento ${document}.`);
      }
    }

    const client = await this.repository.create({
      ...data,
      document,
    });

    return toClientResponse(client);
  }
}
