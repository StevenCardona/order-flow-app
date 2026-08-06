import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';
import { toShippingMethodResponse } from '../shared/shipping-method.mapper';
import { ShippingMethodResponseDTO } from '../shared/shipping-method.response';
import { CreateShippingMethodDTO } from './create-shipping-method.model';

export class CreateShippingMethodUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  /**
   * Creates a new shipping method.
   * @param data - Shipping method creation payload
   * @returns Created shipping method response DTO
   */
  async execute(data: CreateShippingMethodDTO): Promise<ShippingMethodResponseDTO> {
    // Persist shipping method
    const shippingMethod = await this.repository.create(data);
    // Map to response DTO
    return toShippingMethodResponse(shippingMethod);
  }
}
