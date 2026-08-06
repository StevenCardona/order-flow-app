import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';
import { toShippingMethodResponse } from '../shared/shipping-method.mapper';
import { ShippingMethodResponseDTO } from '../shared/shipping-method.response';
import { UpdateShippingMethodDTO } from './update-shipping-method.model';

export class UpdateShippingMethodUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  async execute(id: string, data: UpdateShippingMethodDTO): Promise<ShippingMethodResponseDTO> {
    const existing = await this.repository.getById(id);
    if (!existing) {
      throw new NotFoundError('No se encontró el método de envío.');
    }

    const shippingMethod = await this.repository.update(id, data);
    return toShippingMethodResponse(shippingMethod);
  }
}
