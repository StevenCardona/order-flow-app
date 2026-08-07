import { NotFoundError } from '@/infrastructure/errors';
import type { ShippingMethod } from '@/domain/shipping-methods/shipping-method.entity';
import { IShippingMethodRepository } from '@/infrastructure/ports';
import { UpdateShippingMethodDTO } from './update-shipping-method.model';

export class UpdateShippingMethodUseCase {
  constructor(private readonly repository: IShippingMethodRepository) {}

  /**
   * Updates an existing shipping method after validating it exists.
   * @param id - Shipping method ID
   * @param data - Partial update payload
   * @returns Updated shipping method with audit includes
   */
  async execute(id: string, data: UpdateShippingMethodDTO): Promise<ShippingMethod> {
    const existing = await this.repository.getById(id);
    if (!existing) {
      throw new NotFoundError('No se encontró el método de envío.');
    }

    return this.repository.update(id, data);
  }
}
