import { NotFoundError } from '@/infrastructure/errors/app-errors';
import { IOrderRepository } from '@/persistence/types/interfaces/orders/iorder.repository';
import { toOrderResponse } from '../shared/order/order.mapper';
import { OrderResponseDTO } from '../shared/order/order.response';

export class GetOrderByIdUseCase {
  constructor(private readonly repository: IOrderRepository) {}

  /**
   * Loads a single order with all line items and product details.
   */
  async execute(id: string): Promise<OrderResponseDTO> {
    const order = await this.repository.getById(id);
    if (!order) {
      throw new NotFoundError('No se encontró el pedido.');
    }
    return toOrderResponse(order);
  }
}
