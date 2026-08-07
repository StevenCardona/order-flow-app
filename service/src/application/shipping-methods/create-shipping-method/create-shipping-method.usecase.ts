import { IShippingMethodRepository } from '@/infrastructure/ports';
import type { ShippingMethod } from '@/domain/shipping-methods/shipping-method.entity';
import { CreateShippingMethodDTO } from './create-shipping-method.model';

export class CreateShippingMethodUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  /**
   * Creates a new shipping method.
   * @param data - Shipping method creation payload
   * @returns Created shipping method with audit includes
   */
  async execute(data: CreateShippingMethodDTO): Promise<ShippingMethod> {
    return this.repository.create(data);
  }
}
