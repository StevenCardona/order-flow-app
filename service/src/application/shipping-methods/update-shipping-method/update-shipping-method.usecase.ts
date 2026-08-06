import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';
import { toShippingMethodResponse } from '../shared/shipping-method.mapper';
import { ShippingMethodResponseDTO } from '../shared/shipping-method.response';
import { UpdateShippingMethodDTO } from './update-shipping-method.model';

export class UpdateShippingMethodUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  /**
   * Updates an existing shipping method after validating it exists.
   * @param id - Shipping method ID
   * @param data - Partial update payload
   * @returns Updated shipping method response DTO
   */
  async execute(id: string, data: UpdateShippingMethodDTO): Promise<ShippingMethodResponseDTO> {
    // Validate shipping method exists
    const existing = await this.repository.getById(id);
    if (!existing) {
      throw new NotFoundError('No se encontró el método de envío.');
    }

    // Persist update
    const shippingMethod = await this.repository.update(id, data);
    // Map to response DTO
    return toShippingMethodResponse(shippingMethod);
  }
}
