import { AppError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { OrderStatus } from '@/persistence/types/constants/order-status';
import { IOrderRepository } from '@/persistence/types/interfaces/orders/iorder.repository';
import { notifyOrderStatusChanged } from '../shared/order.events';
import { toOrderResponse } from '../shared/order/order.mapper';
import { OrderResponseDTO } from '../shared/order/order.response';
import { CancelOrderDTO } from './cancel-order.model';

export class CancelOrderUseCase {
  constructor(private readonly orderRepository: IOrderRepository) {}

  /**
   * Cancels an order: sets status to cancelled, stores the reason in notes,
   * and updates audit timestamps via the repository.
   */
  async execute(id: string, data: CancelOrderDTO): Promise<OrderResponseDTO> {
    const reason = data.reason?.trim();
    if (!reason) {
      throw new AppError('El motivo de cancelación es obligatorio.');
    }

    const existing = await this.orderRepository.getById(id);
    if (!existing) {
      throw new NotFoundError('No se encontró el pedido.');
    }

    if (existing.status === OrderStatus.CANCELLED) {
      throw new AppError('El pedido ya está cancelado.');
    }

    const order = await this.orderRepository.cancel(id, {
      reason,
      updatedBy: data.updatedBy,
    });

    notifyOrderStatusChanged(order, existing.status);
    return toOrderResponse(order);
  }
}
