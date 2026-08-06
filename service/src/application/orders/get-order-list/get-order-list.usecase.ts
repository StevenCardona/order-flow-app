import { IOrderRepository } from '@/persistence/types/interfaces/orders/iorder.repository';
import { toOrderListResponse } from '../shared/order/order.mapper';
import { OrderListResponseDTO } from '../shared/order/order.response';

export class GetOrderListUseCase {
  constructor(private readonly repository: IOrderRepository) {}

  /**
   * Returns all orders as lightweight list DTOs (header + itemsCount + money fields).
   * @param activeOnly - When true, excludes cancelled orders.
   */
  async execute(activeOnly = false): Promise<OrderListResponseDTO[]> {
    const orders = await this.repository.getAll(activeOnly);
    return orders.map(toOrderListResponse);
  }
}
