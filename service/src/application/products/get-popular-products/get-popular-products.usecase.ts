import { CacheKeys, ICacheService } from '@/infrastructure/cache';
import { POPULAR_PRODUCTS_CACHE_TTL_SECONDS } from '@/infrastructure/config';
import type { ProductMostOrdered } from '@/domain/products/product.entity';
import { IProductRepository } from '@/infrastructure/ports';
import { GetPopularProductsRequest } from './get-popular-products.model';

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

export class GetPopularProductsUseCase {
  constructor(
    private readonly repository: IProductRepository,
    private readonly cache: ICacheService,
  ) {}

  /**
   * Returns the top active products by distinct order count, then units sold.
   * Results are cached in Redis (or no-op when Redis is unavailable).
   */
  async execute(request: GetPopularProductsRequest = {}): Promise<ProductMostOrdered[]> {
    const limit = clampLimit(request.limit);
    const cacheKey = CacheKeys.products.popular(limit);

    const cached = await this.cache.get<ProductMostOrdered[]>(cacheKey);
    if (cached !== null) {
      return cached;
    }

    const rows = await this.repository.getMostOrdered(limit);
    await this.cache.set(cacheKey, rows, POPULAR_PRODUCTS_CACHE_TTL_SECONDS);
    return rows;
  }
}

function clampLimit(limit: number | undefined): number {
  if (limit === undefined || !Number.isFinite(limit)) {
    return DEFAULT_LIMIT;
  }
  const normalized = Math.floor(limit);
  if (normalized < 1) {
    return DEFAULT_LIMIT;
  }
  return Math.min(normalized, MAX_LIMIT);
}
