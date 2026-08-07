import { NotFoundError } from '@/infrastructure/errors';
import type { Order } from '@/domain/orders/order.entity';
import { IOrderRepository } from '@/infrastructure/ports';

export class GetOrderByIdUseCase {
  constructor(private readonly repository: IOrderRepository) {}

  /**
   * Loads a single order with all line items and product details.
   */
  async execute(id: string): Promise<Order> {
    const order = await this.repository.getById(id);
    if (!order) {
      throw new NotFoundError('No se encontró el pedido.');
    }
    return order;
  }
}
