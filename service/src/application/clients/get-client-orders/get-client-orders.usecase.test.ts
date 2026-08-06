import { NotFoundError } from '@/infrastructure/errors/app-errors';
import {
  createClientRepositoryMock,
  makeClientWithOrders,
  makeOrder,
  makeOrderItem,
} from '../shared/testing/client.test-helpers';
import { GetClientOrdersUseCase } from './get-client-orders.usecase';

describe('GetClientOrdersUseCase', () => {
  it('returns the client with orders and items mapped', async () => {
    const client = makeClientWithOrders({
      id: 'client-1',
      fullName: 'Ana Pérez',
      createdByUser: { username: 'admin' },
      orders: [
        makeOrder({
          id: 'order-1',
          orderNumber: 'ORD-001',
          clientId: 'client-1',
          createdByUser: { username: 'seller' },
          updatedByUser: { username: 'admin' },
          items: [
            makeOrderItem({
              id: 'item-1',
              orderId: 'order-1',
              productId: 'prod-1',
              quantity: 2,
              unitPrice: { toString: () => '15.00' } as never,
              totalPrice: { toString: () => '30.00' } as never,
              createdByUser: { username: 'seller' },
              updatedByUser: null,
            }),
          ],
        }),
      ],
    });

    const repository = createClientRepositoryMock({
      getByIdWithOrders: jest.fn().mockResolvedValue(client),
    });

    const useCase = new GetClientOrdersUseCase(repository);
    const result = await useCase.execute('client-1');

    expect(repository.getByIdWithOrders).toHaveBeenCalledWith('client-1');
    expect(result.fullName).toBe('Ana Pérez');
    expect(result.createdByName).toBe('admin');
    expect(result.orders).toHaveLength(1);
    expect(result.orders[0].orderNumber).toBe('ORD-001');
    expect(result.orders[0].createdByName).toBe('seller');
    expect(result.orders[0].updatedByName).toBe('admin');
    expect(result.orders[0].items).toHaveLength(1);
    expect(result.orders[0].items[0].quantity).toBe(2);
    expect(result.orders[0].items[0].unitPrice).toBe('15.00');
    expect(result.orders[0].items[0].totalPrice).toBe('30.00');
    expect(result.orders[0].items[0].createdByName).toBe('seller');
    expect(result.orders[0].items[0].updatedByName).toBeNull();
  });

  it('throws NotFoundError when the client does not exist', async () => {
    const repository = createClientRepositoryMock({
      getByIdWithOrders: jest.fn().mockResolvedValue(null),
    });

    const useCase = new GetClientOrdersUseCase(repository);

    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
  });
});
