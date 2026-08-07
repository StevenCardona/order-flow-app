import { AppError, NotFoundError } from '@/infrastructure/errors';
import type { Order } from '@/domain/orders/order.entity';
import {
  isOrderCancellable,
  orderNotCancellableMessage,
} from '@/domain/orders/order.transitions';
import { IOrderRepository } from '@/infrastructure/ports';
import { notifyOrderStatusChanged } from '../shared/order.events';
import { CancelOrderDTO } from './cancel-order.model';

export class CancelOrderUseCase {
  constructor(private readonly orderRepository: IOrderRepository) {}

  /**
   * Cancels an order: sets status to cancelled, stores the reason in notes,
   * and updates audit timestamps via the repository.
   */
  async execute(id: string, data: CancelOrderDTO): Promise<Order> {
    const reason = data.reason?.trim();
    if (!reason) {
      throw new AppError('El motivo de cancelación es obligatorio.');
    }

    const existing = await this.orderRepository.getById(id);
    if (!existing) {
      throw new NotFoundError('No se encontró el pedido.');
    }

    if (!isOrderCancellable(existing.status)) {
      throw new AppError(orderNotCancellableMessage(existing.status));
    }

    const order = await this.orderRepository.cancel(id, {
      notes: reason,
      updatedBy: data.updatedBy,
    });

    notifyOrderStatusChanged(order, existing.status);
    return order;
  }
}
