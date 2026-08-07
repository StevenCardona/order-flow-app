import { NotFoundError } from '@/infrastructure/errors';
import type { ShippingMethod } from '@/domain/shipping-methods/shipping-method.entity';
import { IShippingMethodRepository } from '@/infrastructure/ports';

export class GetShippingMethodByIdUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  /**
   * Retrieves a shipping method by ID.
   * @param id - Shipping method ID
   * @returns Shipping method with audit includes
   */
  async execute(id: string): Promise<ShippingMethod> {
    const shippingMethod = await this.repository.getById(id);

    if (!shippingMethod) {
      throw new NotFoundError('No se encontró el método de envío.');
    }

    return shippingMethod;
  }
}
