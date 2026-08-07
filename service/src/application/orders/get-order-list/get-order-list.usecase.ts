import { IOrderRepository } from '@/infrastructure/ports';
import type { Order } from '@/domain/orders/order.entity';

export class GetOrderListUseCase {
  constructor(private readonly repository: IOrderRepository) {}

  /**
   * Returns all orders as lightweight list rows (header + items count).
   * @param activeOnly - When true, excludes cancelled orders.
   */
  async execute(activeOnly = false): Promise<Order[]> {
    return this.repository.getAll(activeOnly);
  }
}
