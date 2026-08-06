import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';
import { toShippingMethodResponse } from '../shared/shipping-method.mapper';
import { ShippingMethodResponseDTO } from '../shared/shipping-method.response';

export class GetShippingMethodListUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  async execute(activeOnly = false): Promise<ShippingMethodResponseDTO[]> {
    const shippingMethods = await this.repository.getAll(activeOnly);
    return shippingMethods.map(toShippingMethodResponse);
  }
}
