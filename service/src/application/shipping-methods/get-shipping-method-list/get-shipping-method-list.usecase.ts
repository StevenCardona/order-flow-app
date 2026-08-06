import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';
import { toShippingMethodResponse } from '../shared/shipping-method.mapper';
import { ShippingMethodResponseDTO } from '../shared/shipping-method.response';

export class GetShippingMethodListUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  /**
   * Lists all shipping methods, optionally filtered to active ones.
   * @param activeOnly - When true, returns only active shipping methods
   * @returns Array of shipping method response DTOs
   */
  async execute(activeOnly = false): Promise<ShippingMethodResponseDTO[]> {
    // Load shipping methods
    const shippingMethods = await this.repository.getAll(activeOnly);
    // Map to response DTOs
    return shippingMethods.map(toShippingMethodResponse);
  }
}
