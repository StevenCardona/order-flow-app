import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';
import { toShippingMethodResponse } from '../shared/shipping-method.mapper';
import { ShippingMethodResponseDTO } from '../shared/shipping-method.response';
import { CreateShippingMethodDTO } from './create-shipping-method.model';

export class CreateShippingMethodUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  async execute(data: CreateShippingMethodDTO): Promise<ShippingMethodResponseDTO> {
    const shippingMethod = await this.repository.create(data);
    return toShippingMethodResponse(shippingMethod);
  }
}
