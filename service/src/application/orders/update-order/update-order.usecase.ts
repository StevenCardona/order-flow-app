import { AppError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { IOrderRepository } from '@/persistence/types/interfaces/orders/iorder.repository';
import { IProductRepository } from '@/persistence/types/interfaces/products/iproduct.repository';
import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';
import { calculateLineTotal, calculateOrderTotals } from '../shared/order.chart';
import { notifyOrderStatusChanged } from '../shared/order.events';
import { toOrderResponse } from '../shared/order/order.mapper';
import { OrderResponseDTO } from '../shared/order/order.response';
import {
  UpdateOrderDTO,
  UpdateOrderItemCreatePersist,
  UpdateOrderItemUpdatePersist,
  UpdateOrderPersistDTO,
} from './update-order.model';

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
  async execute(id: string, data: UpdateOrderDTO): Promise<OrderResponseDTO> {
    const existing = await this.orderRepository.getById(id);
    if (!existing) {
      throw new NotFoundError('No se encontró el pedido.');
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
      shippingPrice = Number(shipping.price.toString());
    }

    const persist: UpdateOrderPersistDTO = {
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

      const existingIds = new Set(existing.items.map((item) => item.id));
      const payloadIds = new Set(data.items.filter((item) => item.id).map((item) => item.id as string));

      for (const itemId of payloadIds) {
        if (!existingIds.has(itemId)) {
          throw new AppError(`El ítem ${itemId} no pertenece a este pedido.`);
        }
      }

      const create: UpdateOrderItemCreatePersist[] = [];
      const update: UpdateOrderItemUpdatePersist[] = [];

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

        const unitPrice = Number(product.price.toString());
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

      const deleteIds = existing.items.filter((item) => !payloadIds.has(item.id)).map((item) => item.id);

      const pricedLines = [...update, ...create].map((item) => ({
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      }));

      persist.items = { create, update, deleteIds };
      persist.totals = calculateOrderTotals(pricedLines, shippingPrice);
    } else if (data.shippingMethodId !== undefined) {
      // Shipping changed without item payload — recalc totals from existing line snapshots.
      const pricedLines = existing.items.map((item) => ({
        quantity: item.quantity,
        unitPrice: Number(item.unitPrice.toString()),
      }));
      persist.totals = calculateOrderTotals(pricedLines, shippingPrice);
    }

    const order = await this.orderRepository.update(id, persist);

    if (data.status !== undefined) {
      notifyOrderStatusChanged(order, existing.status);
    }

    return toOrderResponse(order);
  }
}
