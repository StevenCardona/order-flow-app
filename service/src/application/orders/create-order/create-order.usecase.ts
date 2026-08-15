import { AppError, NotFoundError } from '@/infrastructure/errors';
import { IClientRepository, IOrderRepository, IProductRepository, IShippingMethodRepository } from '@/infrastructure/ports';
import type { Order } from '@/domain/orders/order.entity';
import { calculateLineTotal, calculateOrderTotals } from '../shared/calculations';
import { notifyOrderCreated } from '../shared/order.events';
import { assertItemsWithinStock } from '../shared/stock';
import { generateOrderNumber } from '../shared/generate-order-number';
import type { CreateOrderItemPayload } from '@/persistence/repositories/orders/types/payload/order.payload';
import { CreateOrderDTO } from './create-order.model';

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
  async execute(data: CreateOrderDTO): Promise<Order> {
    if (!data.idempotencyKey?.trim()) {
      throw new AppError('La clave de idempotencia es obligatoria.');
    }
    if (!data.shippingAddress?.trim()) {
      throw new AppError('La direcciÃ³n de envÃ­o es obligatoria.');
    }
    if (!data.items?.length) {
      throw new AppError('El pedido debe incluir al menos un producto.');
    }

    const existing = await this.orderRepository.getByIdempotencyKey(data.idempotencyKey.trim());
    if (existing) {
      return existing;
    }

    const client = await this.clientRepository.getById(data.clientId);
    if (!client) {
      throw new NotFoundError('No se encontrÃ³ el cliente.');
    }

    let shippingPrice = 0;
    if (data.shippingMethodId) {
      const shipping = await this.shippingMethodRepository.getById(data.shippingMethodId);
      if (!shipping) {
        throw new NotFoundError('No se encontrÃ³ el mÃ©todo de envÃ­o.');
      }
      shippingPrice = Number(shipping.price);
    }

    const items: CreateOrderItemPayload[] = [];
    const catalog = new Map<string, { name: string; stock: number }>();
    for (const line of data.items) {
      if (!Number.isInteger(line.quantity) || line.quantity < 1) {
        throw new AppError('La cantidad de cada producto debe ser un entero mayor a 0.');
      }

      const product = await this.productRepository.getById(line.productId);
      if (!product) {
        throw new NotFoundError(`No se encontrÃ³ el producto ${line.productId}.`);
      }
      if (!product.isActive) {
        throw new AppError(`El producto ${product.name} no está activo.`);
      }

      catalog.set(product.id, { name: product.name, stock: product.stock });

      const unitPrice = Number(product.price);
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

    assertItemsWithinStock(data.items, catalog);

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
    return order;
  }
}
