import { CancelOrderUseCase } from '@/application/orders/cancel-order/cancel-order.usecase';
import { CreateOrderUseCase } from '@/application/orders/create-order/create-order.usecase';
import { GetOrderByIdUseCase } from '@/application/orders/get-order-by-id/get-order-by-id.usecase';
import { GetOrderListUseCase } from '@/application/orders/get-order-list/get-order-list.usecase';
import { GetOrdersPaginatedUseCase } from '@/application/orders/get-orders-paginated/get-orders-paginated.usecase';
import { UpdateOrderUseCase } from '@/application/orders/update-order/update-order.usecase';
import { ClientRepository } from '@/persistence/repositories/clients/client/client.repository';
import { OrderRepository } from '@/persistence/repositories/orders/order/order.repository';
import { ProductRepository } from '@/persistence/repositories/products/product/product.repository';
import { ShippingMethodRepository } from '@/persistence/repositories/shipping/shipping-method/shipping-method.repository';
import { OrdersController } from './orders.controller';

const orderRepository = new OrderRepository();
const clientRepository = new ClientRepository();
const productRepository = new ProductRepository();
const shippingMethodRepository = new ShippingMethodRepository();

const getOrderListUseCase = new GetOrderListUseCase(orderRepository);
const getOrdersPaginatedUseCase = new GetOrdersPaginatedUseCase(orderRepository);
const getOrderByIdUseCase = new GetOrderByIdUseCase(orderRepository);
const createOrderUseCase = new CreateOrderUseCase(
  orderRepository,
  clientRepository,
  productRepository,
  shippingMethodRepository,
);
const updateOrderUseCase = new UpdateOrderUseCase(
  orderRepository,
  clientRepository,
  productRepository,
  shippingMethodRepository,
);
const cancelOrderUseCase = new CancelOrderUseCase(orderRepository);

export const ordersController = new OrdersController(
  getOrderListUseCase,
  getOrdersPaginatedUseCase,
  getOrderByIdUseCase,
  createOrderUseCase,
  updateOrderUseCase,
  cancelOrderUseCase,
);
