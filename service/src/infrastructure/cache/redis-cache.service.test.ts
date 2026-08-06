import { RedisCacheService } from './redis-cache.service';

describe('RedisCacheService', () => {
  function createClientMock() {
    return {
      get: jest.fn(),
      set: jest.fn(),
      del: jest.fn(),
      scan: jest.fn(),
    };
  }

  it('get returns parsed JSON on hit and null on miss', async () => {
    const client = createClientMock();
    client.get.mockResolvedValueOnce(JSON.stringify({ id: 1 }));
    client.get.mockResolvedValueOnce(null);

    const cache = new RedisCacheService(client as never);

    await expect(cache.get<{ id: number }>('k')).resolves.toEqual({ id: 1 });
    await expect(cache.get('k')).resolves.toBeNull();
  });

  it('set writes JSON with EX ttl', async () => {
    const client = createClientMock();
    client.set.mockResolvedValue('OK');
    const cache = new RedisCacheService(client as never);

    await cache.set('products:popular:10', [{ id: 'p1' }], 120);

    expect(client.set).toHaveBeenCalledWith(
      'products:popular:10',
      JSON.stringify([{ id: 'p1' }]),
      'EX',
      120,
    );
  });

  it('get returns null when Redis throws instead of failing the caller', async () => {
    const client = createClientMock();
    client.get.mockRejectedValue(new Error('connection refused'));
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);

    const cache = new RedisCacheService(client as never);
    await expect(cache.get('k')).resolves.toBeNull();

    warn.mockRestore();
  });

  it('delByPrefix scans and deletes matching keys', async () => {
    const client = createClientMock();
    client.scan
      .mockResolvedValueOnce(['10', ['orderflow:products:popular:5', 'orderflow:products:popular:10']])
      .mockResolvedValueOnce(['0', []]);
    client.del.mockResolvedValue(2);

    const cache = new RedisCacheService(client as never);
    await cache.delByPrefix('orderflow:products:popular:');

    expect(client.scan).toHaveBeenCalled();
    expect(client.del).toHaveBeenCalledWith(
      'orderflow:products:popular:5',
      'orderflow:products:popular:10',
    );
  });
});
