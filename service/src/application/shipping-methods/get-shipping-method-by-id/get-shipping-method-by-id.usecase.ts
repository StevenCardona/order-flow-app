import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';
import { toShippingMethodResponse } from '../shared/shipping-method.mapper';
import { ShippingMethodResponseDTO } from '../shared/shipping-method.response';

export class GetShippingMethodByIdUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  async execute(id: string): Promise<ShippingMethodResponseDTO> {
    const shippingMethod = await this.repository.getById(id);

    if (!shippingMethod) {
      throw new NotFoundError('No se encontró el método de envío.');
    }

    return toShippingMethodResponse(shippingMethod);
  }
}
