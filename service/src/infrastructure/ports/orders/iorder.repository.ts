import type { OrdersPaginatedCriteria } from '@/application/orders/get-orders-paginated/get-orders-paginated.model';
import type { Order } from '@/domain/orders/order.entity';
import type { PaginationQuery } from '@/infrastructure/pagination';
import type {
  CancelOrderPayload,
  CreateOrderPayload,
  UpdateOrderPayload,
} from '@/persistence/repositories/orders/types/payload/order.payload';

export interface IOrderRepository {
  create(data: CreateOrderPayload): Promise<Order>;
  update(id: string, data: UpdateOrderPayload): Promise<Order>;
  cancel(id: string, data: CancelOrderPayload): Promise<Order>;

  getById(id: string): Promise<Order | null>;
  getByIdempotencyKey(idempotencyKey: string): Promise<Order | null>;
  getAll(activeOnly?: boolean): Promise<Order[]>;
  getPaginated(query: PaginationQuery<OrdersPaginatedCriteria>): Promise<{ data: Order[]; total: number }>;
}
