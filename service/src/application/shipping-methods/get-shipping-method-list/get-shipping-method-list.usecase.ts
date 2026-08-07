import type { ShippingMethod } from '@/domain/shipping-methods/shipping-method.entity';
import { IShippingMethodRepository } from '@/infrastructure/ports';

export class GetShippingMethodListUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  /**
   * Lists all shipping methods, optionally filtered to active ones.
   * @param activeOnly - When true, returns only active shipping methods
   * @returns Shipping methods with audit includes
   */
  async execute(activeOnly = false): Promise<ShippingMethod[]> {
    return this.repository.getAll(activeOnly);
  }
}
