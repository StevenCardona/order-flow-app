import { AppError, NotFoundError } from '@/infrastructure/errors';
import { IClientRepository, IOrderRepository, IProductRepository, IShippingMethodRepository } from '@/infrastructure/ports';
import type { Order } from '@/domain/orders/order.entity';
import {
  canTransitionOrderStatus,
  getOrderCapabilities,
  invalidOrderStatusTransitionMessage,
  orderFieldNotEditableMessage,
  orderNotUpdatableMessage,
} from '@/domain/orders/order.transitions';
import { calculateLineTotal, calculateOrderTotals } from '../shared/calculations';
import { notifyOrderStatusChanged } from '../shared/order.events';
import { assertItemsWithinStock } from '../shared/stock';
import type {
  UpdateOrderItemCreatePayload,
  UpdateOrderItemUpdatePayload,
  UpdateOrderPayload,
} from '@/persistence/repositories/orders/types/payload/order.payload';
import { UpdateOrderDTO } from './update-order.model';

export class UpdateOrderUseCase {
  constructor(
    private readonly orderRepository: IOrderRepository,
    private readonly clientRepository: IClientRepository,
    private readonly productRepository: IProductRepository,
    private readonly shippingMethodRepository: IShippingMethodRepository,
  ) {}

  /**
   * Updates order header fields and optionally upserts line items.
   * When `items` is provided: update by id, create without id, delete missing ids.
   * Recalculates totals from current product prices when items change (or shipping/client affects shipping).
   */
  async execute(id: string, data: UpdateOrderDTO): Promise<Order> {
    const existing = await this.orderRepository.getById(id);
    if (!existing) {
      throw new NotFoundError('No se encontró el pedido.');
    }

    const capabilities = getOrderCapabilities(existing.status);

    if (!capabilities.canUpdate) {
      throw new AppError(orderNotUpdatableMessage(existing.status));
    }

    if (data.status !== undefined && data.status !== existing.status) {
      if (!canTransitionOrderStatus(existing.status, data.status)) {
        throw new AppError(
          invalidOrderStatusTransitionMessage(existing.status, data.status),
        );
      }
    }

    if (data.items !== undefined && !capabilities.canEditItems) {
      throw new AppError(orderFieldNotEditableMessage('items'));
    }
    if (data.clientId !== undefined && !capabilities.canEditClient) {
      throw new AppError(orderFieldNotEditableMessage('client'));
    }
    if (
      (data.shippingMethodId !== undefined ||
        data.shippingAddress !== undefined ||
        data.shippingAddressDetails !== undefined) &&
      !capabilities.canEditShipping
    ) {
      throw new AppError(orderFieldNotEditableMessage('shipping'));
    }
    if (data.paymentMethod !== undefined && !capabilities.canEditPayment) {
      throw new AppError(orderFieldNotEditableMessage('payment'));
    }
    if (data.notes !== undefined && !capabilities.canEditNotes) {
      throw new AppError(orderFieldNotEditableMessage('notes'));
    }

    if (data.clientId !== undefined) {
      const client = await this.clientRepository.getById(data.clientId);
      if (!client) {
        throw new NotFoundError('No se encontró el cliente.');
      }
    }

    const shippingMethodId =
      data.shippingMethodId !== undefined ? data.shippingMethodId : existing.shippingMethodId;

    let shippingPrice = 0;
    if (shippingMethodId) {
      const shipping = await this.shippingMethodRepository.getById(shippingMethodId);
      if (!shipping) {
        throw new NotFoundError('No se encontró el método de envío.');
      }
      shippingPrice = Number(shipping.price);
    }

    const persist: UpdateOrderPayload = {
      updatedBy: data.updatedBy,
    };

    if (data.clientId !== undefined) persist.clientId = data.clientId;
    if (data.shippingMethodId !== undefined) persist.shippingMethodId = data.shippingMethodId;
    if (data.shippingAddress !== undefined) {
      if (!data.shippingAddress.trim()) {
        throw new AppError('La dirección de envío es obligatoria.');
      }
      persist.shippingAddress = data.shippingAddress.trim();
    }
    if (data.shippingAddressDetails !== undefined) {
      persist.shippingAddressDetails = data.shippingAddressDetails;
    }
    if (data.paymentMethod !== undefined) persist.paymentMethod = data.paymentMethod;
    if (data.status !== undefined) persist.status = data.status;
    if (data.notes !== undefined) persist.notes = data.notes;

    if (data.items !== undefined) {
      if (data.items.length === 0) {
        throw new AppError('El pedido debe incluir al menos un producto.');
      }

      const existingItems = existing.items ?? [];
      const existingIds = new Set(existingItems.map((item) => item.id));
      const payloadIds = new Set(data.items.filter((item) => item.id).map((item) => item.id as string));

      for (const itemId of payloadIds) {
        if (!existingIds.has(itemId)) {
          throw new AppError(`El ítem ${itemId} no pertenece a este pedido.`);
        }
      }

      const create: UpdateOrderItemCreatePayload[] = [];
      const update: UpdateOrderItemUpdatePayload[] = [];
      const catalog = new Map<string, { name: string; stock: number }>();

      for (const line of data.items) {
        if (!Number.isInteger(line.quantity) || line.quantity < 1) {
          throw new AppError('La cantidad de cada producto debe ser un entero mayor a 0.');
        }

        const product = await this.productRepository.getById(line.productId);
        if (!product) {
          throw new NotFoundError(`No se encontró el producto ${line.productId}.`);
        }
        if (!product.isActive) {
          throw new AppError(`El producto ${product.name} no está activo.`);
        }

        catalog.set(product.id, { name: product.name, stock: product.stock });

        const unitPrice = Number(product.price);
        const totalPrice = calculateLineTotal(unitPrice, line.quantity);

        if (line.id) {
          update.push({
            id: line.id,
            productId: product.id,
            quantity: line.quantity,
            unitPrice,
            totalPrice,
            observations: line.observations ?? null,
            variants: line.variants ?? null,
            updatedBy: data.updatedBy,
          });
        } else {
          create.push({
            productId: product.id,
            quantity: line.quantity,
            unitPrice,
            totalPrice,
            observations: line.observations ?? null,
            variants: line.variants ?? null,
            createdBy: data.updatedBy ?? existing.createdBy,
          });
        }
      }

      assertItemsWithinStock(data.items, catalog);

      const deleteIds = existingItems.filter((item) => !payloadIds.has(item.id)).map((item) => item.id);

      const pricedLines = [...update, ...create].map((item) => ({
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      }));

      persist.items = { create, update, deleteIds };
      persist.totals = calculateOrderTotals(pricedLines, shippingPrice);
    } else if (data.shippingMethodId !== undefined) {
      const pricedLines = (existing.items ?? []).map((item) => ({
        quantity: item.quantity,
        unitPrice: Number(item.unitPrice),
      }));
      persist.totals = calculateOrderTotals(pricedLines, shippingPrice);
    }

    const order = await this.orderRepository.update(id, persist);

    if (data.status !== undefined) {
      notifyOrderStatusChanged(order, existing.status);
    }

    return order;
  }
}
