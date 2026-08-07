import type { OrdersPaginatedCriteria } from '@/application/orders/get-orders-paginated/get-orders-paginated.model';
import { OrderStatus } from '@/domain/orders/order.constants';
import { Order, OrderToDomain } from '@/domain/orders/order.entity';
import type { PaginationQuery } from '@/infrastructure/pagination';
import { IOrderRepository } from '@/infrastructure/ports';
import { prisma } from '@/persistence/prisma/config/prisma';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { toOrderOrderBy, toOrderWhere } from './order-paginated.mapper';
import { orderListInclude, orderWithItemsInclude, sortOrder } from './types/include/order.include';
import type {
  CancelOrderPayload,
  CreateOrderPayload,
  UpdateOrderPayload,
} from './types/payload/order.payload';

function toNullableJson(
  value: Record<string, unknown> | null | undefined,
): Prisma.InputJsonValue | typeof Prisma.JsonNull | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return Prisma.JsonNull;
  }
  return value as Prisma.InputJsonValue;
}

export class OrderRepository implements IOrderRepository {
  async create(data: CreateOrderPayload): Promise<Order> {
    const { totals, items, status, ...header } = data;

    const order = await prisma.order.create({
      data: {
        orderNumber: header.orderNumber,
        idempotencyKey: header.idempotencyKey,
        clientId: header.clientId,
        shippingMethodId: header.shippingMethodId ?? null,
        shippingAddress: header.shippingAddress,
        shippingAddressDetails: header.shippingAddressDetails ?? null,
        paymentMethod: header.paymentMethod,
        status: status ?? OrderStatus.PENDING,
        subtotal: totals.subtotal,
        discountAmount: totals.discountAmount,
        taxAmount: totals.taxAmount,
        totalPrice: totals.totalPrice,
        notes: header.notes ?? null,
        createdBy: header.createdBy,
        createdAt: new Date(),
        items: {
          create: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.totalPrice,
            observations: item.observations ?? null,
            variants: toNullableJson(item.variants ?? null),
            createdBy: item.createdBy,
            createdAt: new Date(),
          })),
        },
      },
      include: orderWithItemsInclude,
    });

    return OrderToDomain(order);
  }

  async update(id: string, data: UpdateOrderPayload): Promise<Order> {
    const { totals, items, ...header } = data;

    const order = await prisma.$transaction(async (tx) => {
      if (items) {
        if (items.deleteIds.length > 0) {
          await tx.orderItem.deleteMany({
            where: { id: { in: items.deleteIds }, orderId: id },
          });
        }

        for (const item of items.update) {
          await tx.orderItem.update({
            where: { id: item.id },
            data: {
              productId: item.productId,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              totalPrice: item.totalPrice,
              observations: item.observations ?? null,
              variants: toNullableJson(item.variants),
              updatedBy: item.updatedBy,
              updatedAt: new Date(),
            },
          });
        }

        if (items.create.length > 0) {
          await tx.orderItem.createMany({
            data: items.create.map((item) => ({
              orderId: id,
              productId: item.productId,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              totalPrice: item.totalPrice,
              observations: item.observations ?? null,
              variants: toNullableJson(item.variants ?? null),
              createdBy: item.createdBy,
              createdAt: new Date(),
            })),
          });
        }
      }

      return tx.order.update({
        where: { id },
        data: {
          clientId: header.clientId,
          shippingMethodId: header.shippingMethodId,
          shippingAddress: header.shippingAddress,
          shippingAddressDetails: header.shippingAddressDetails,
          paymentMethod: header.paymentMethod,
          status: header.status,
          notes: header.notes,
          updatedBy: header.updatedBy,
          ...(totals
            ? {
                subtotal: totals.subtotal,
                discountAmount: totals.discountAmount,
                taxAmount: totals.taxAmount,
                totalPrice: totals.totalPrice,
              }
            : {}),
          updatedAt: new Date(),
        },
        include: orderWithItemsInclude,
      });
    });

    return OrderToDomain(order);
  }

  async cancel(id: string, data: CancelOrderPayload): Promise<Order> {
    const order = await prisma.order.update({
      where: { id },
      data: {
        notes: data.notes,
        updatedBy: data.updatedBy,
        status: OrderStatus.CANCELLED,
        updatedAt: new Date(),
      },
      include: orderWithItemsInclude,
    });

    return OrderToDomain(order);
  }

  async getById(id: string): Promise<Order | null> {
    const order = await prisma.order.findUnique({
      where: { id },
      include: orderWithItemsInclude,
    });
    return order ? OrderToDomain(order) : null;
  }

  async getByIdempotencyKey(idempotencyKey: string): Promise<Order | null> {
    const order = await prisma.order.findUnique({
      where: { idempotencyKey },
      include: orderWithItemsInclude,
    });
    return order ? OrderToDomain(order) : null;
  }

  async getAll(activeOnly = false): Promise<Order[]> {
    const orders = await prisma.order.findMany({
      where: activeOnly ? { status: { not: OrderStatus.CANCELLED } } : undefined,
      include: orderListInclude,
      orderBy: sortOrder,
    });
    return orders.map(OrderToDomain);
  }

  async getPaginated(
    query: PaginationQuery<OrdersPaginatedCriteria>,
  ): Promise<{ data: Order[]; total: number }> {
    const where = toOrderWhere(query.criteria);
    const orderBy = toOrderOrderBy(query.sort);

    const [rows, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: orderListInclude,
        orderBy,
        skip: query.offset,
        take: query.limit,
      }),
      prisma.order.count({ where }),
    ]);

    return { data: rows.map(OrderToDomain), total };
  }
}
