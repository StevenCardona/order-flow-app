import { CancelOrderDTO } from '@/application/orders/cancel-order/cancel-order.model';
import { CreateOrderPersistDTO } from '@/application/orders/create-order/create-order.model';
import { UpdateOrderPersistDTO } from '@/application/orders/update-order/update-order.model';
import { PaginationRepoParams } from '@/infrastructure/types/pagination';
import { prisma } from '@/persistence/prisma/config/prisma';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { OrderStatus } from '@/persistence/types/constants/order-status';
import { IOrderRepository } from '@/persistence/types/interfaces/orders/iorder.repository';
import {
  orderListInclude,
  OrderListInclude,
  orderWithItemsInclude,
  OrderWithItemsInclude,
  sortOrder,
} from './order.include';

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
  async create(data: CreateOrderPersistDTO): Promise<OrderWithItemsInclude> {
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

    return order as OrderWithItemsInclude;
  }

  async update(id: string, data: UpdateOrderPersistDTO): Promise<OrderWithItemsInclude> {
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

    return order as OrderWithItemsInclude;
  }

  async cancel(id: string, data: CancelOrderDTO): Promise<OrderWithItemsInclude> {
    const order = await prisma.order.update({
      where: { id },
      data: {
        ...data,
        status: OrderStatus.CANCELLED,
        updatedAt: new Date(),
      },
      include: orderWithItemsInclude,
    });

    return order as OrderWithItemsInclude;
  }

  async getById(id: string): Promise<OrderWithItemsInclude | null> {
    const order = await prisma.order.findUnique({
      where: { id },
      include: orderWithItemsInclude,
    });
    return order as OrderWithItemsInclude | null;
  }

  async getByIdempotencyKey(idempotencyKey: string): Promise<OrderWithItemsInclude | null> {
    const order = await prisma.order.findUnique({
      where: { idempotencyKey },
      include: orderWithItemsInclude,
    });
    return order as OrderWithItemsInclude | null;
  }

  async getAll(activeOnly = false): Promise<OrderListInclude[]> {
    const orders = await prisma.order.findMany({
      where: activeOnly ? { status: { not: OrderStatus.CANCELLED } } : undefined,
      include: orderListInclude,
      orderBy: sortOrder,
    });
    return orders as OrderListInclude[];
  }

  async getPaginated(
    params: PaginationRepoParams<Prisma.OrderWhereInput, Prisma.OrderOrderByWithRelationInput>,
  ): Promise<{ data: OrderListInclude[]; total: number }> {
    const { skip, take, orderBy, where } = params;

    const [data, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: orderListInclude,
        orderBy,
        skip,
        take,
      }),
      prisma.order.count({ where }),
    ]);

    return { data: data as OrderListInclude[], total };
  }
}
