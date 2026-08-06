import { CancelOrderDTO } from '@/application/orders/cancel-order/cancel-order.model';
import { CreateOrderPersistDTO } from '@/application/orders/create-order/create-order.model';
import { UpdateOrderPersistDTO } from '@/application/orders/update-order/update-order.model';
import { PaginationRepoParams } from '@/infrastructure/types/pagination';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import {
  OrderListInclude,
  OrderWithItemsInclude,
} from '@/persistence/repositories/orders/order/order.include';

export interface IOrderRepository {
  create(data: CreateOrderPersistDTO): Promise<OrderWithItemsInclude>;
  update(id: string, data: UpdateOrderPersistDTO): Promise<OrderWithItemsInclude>;
  cancel(id: string, data: CancelOrderDTO): Promise<OrderWithItemsInclude>;

  getById(id: string): Promise<OrderWithItemsInclude | null>;
  getByIdempotencyKey(idempotencyKey: string): Promise<OrderWithItemsInclude | null>;
  getAll(activeOnly?: boolean): Promise<OrderListInclude[]>;
  getPaginated(
    params: PaginationRepoParams<Prisma.OrderWhereInput, Prisma.OrderOrderByWithRelationInput>,
  ): Promise<{ data: OrderListInclude[]; total: number }>;
}
