import { NotFoundError } from '@/infrastructure/errors';
import {
  createClientRepositoryMock,
  makeClientWithOrders,
  makeOrder,
  makeOrderItem,
} from '@/application/clients/shared/testing/client.test-helpers';
import { GetClientOrdersUseCase } from '@/application/clients/get-client-orders/get-client-orders.usecase';

describe('GetClientOrdersUseCase', () => {
  it('returns the client with orders include payload', async () => {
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
    expect(result).toEqual(client);
    expect(result.orders).toHaveLength(1);
    expect(result.orders![0].orderNumber).toBe('ORD-001');
    expect(result.orders![0].items).toHaveLength(1);
    expect(result.orders![0].items![0].quantity).toBe(2);
  });

  it('throws NotFoundError when the client does not exist', async () => {
    const repository = createClientRepositoryMock({
      getByIdWithOrders: jest.fn().mockResolvedValue(null),
    });

    const useCase = new GetClientOrdersUseCase(repository);

    await expect(useCase.execute('missing')).rejects.toBeInstanceOf(NotFoundError);
  });
});
