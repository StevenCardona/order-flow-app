import { AppError, NotFoundError } from '@/infrastructure/errors/app-errors';
import { IClientRepository } from '@/persistence/types/interfaces/clients/iclient.repository';
import { IOrderRepository } from '@/persistence/types/interfaces/orders/iorder.repository';
import { IProductRepository } from '@/persistence/types/interfaces/products/iproduct.repository';
import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';
import { calculateLineTotal, calculateOrderTotals } from '../shared/order.chart';
import { notifyOrderCreated } from '../shared/order.events';
import { toOrderResponse } from '../shared/order/order.mapper';
import { OrderResponseDTO } from '../shared/order/order.response';
import { generateOrderNumber } from '../shared/generate-order-number';
import { CreateOrderDTO, CreateOrderItemPersist } from './create-order.model';

export class CreateOrderUseCase {
  constructor(
    private readonly orderRepository: IOrderRepository,
    private readonly clientRepository: IClientRepository,
    private readonly productRepository: IProductRepository,
    private readonly shippingMethodRepository: IShippingMethodRepository,
  ) {}

  /**
   * Creates an order with nested line items.
   * Snapshots current product prices, applies store tax/discount, and persists totals.
   * Idempotent when the same idempotencyKey already exists.
   */
  async execute(data: CreateOrderDTO): Promise<OrderResponseDTO> {
    if (!data.idempotencyKey?.trim()) {
      throw new AppError('La clave de idempotencia es obligatoria.');
    }
    if (!data.shippingAddress?.trim()) {
      throw new AppError('La dirección de envío es obligatoria.');
    }
    if (!data.items?.length) {
      throw new AppError('El pedido debe incluir al menos un producto.');
    }

    const existing = await this.orderRepository.getByIdempotencyKey(data.idempotencyKey.trim());
    if (existing) {
      return toOrderResponse(existing);
    }

    const client = await this.clientRepository.getById(data.clientId);
    if (!client) {
      throw new NotFoundError('No se encontró el cliente.');
    }

    let shippingPrice = 0;
    if (data.shippingMethodId) {
      const shipping = await this.shippingMethodRepository.getById(data.shippingMethodId);
      if (!shipping) {
        throw new NotFoundError('No se encontró el método de envío.');
      }
      shippingPrice = Number(shipping.price.toString());
    }

    const items: CreateOrderItemPersist[] = [];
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
      items.push({
        productId: product.id,
        quantity: line.quantity,
        unitPrice,
        totalPrice: calculateLineTotal(unitPrice, line.quantity),
        observations: line.observations ?? null,
        variants: line.variants ?? null,
        createdBy: data.createdBy,
      });
    }

    const totals = calculateOrderTotals(
      items.map((item) => ({ quantity: item.quantity, unitPrice: item.unitPrice })),
      shippingPrice,
    );

    const order = await this.orderRepository.create({
      orderNumber: generateOrderNumber(),
      idempotencyKey: data.idempotencyKey.trim(),
      clientId: data.clientId,
      shippingMethodId: data.shippingMethodId ?? null,
      shippingAddress: data.shippingAddress.trim(),
      shippingAddressDetails: data.shippingAddressDetails ?? null,
      paymentMethod: data.paymentMethod,
      notes: data.notes ?? null,
      createdBy: data.createdBy,
      totals,
      items,
    });

    notifyOrderCreated(order);
    return toOrderResponse(order);
  }
}
