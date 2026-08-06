import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';
import { toShippingMethodResponse } from '../shared/shipping-method.mapper';
import { ShippingMethodResponseDTO } from '../shared/shipping-method.response';

export class GetShippingMethodByIdUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  /**
   * Retrieves a shipping method by ID.
   * @param id - Shipping method ID
   * @returns Shipping method response DTO
   */
  async execute(id: string): Promise<ShippingMethodResponseDTO> {
    // Load shipping method
    const shippingMethod = await this.repository.getById(id);

    // Validate shipping method exists
    if (!shippingMethod) {
      throw new NotFoundError('No se encontró el método de envío.');
    }

    // Map to response DTO
    return toShippingMethodResponse(shippingMethod);
  }
}
