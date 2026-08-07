import { Request } from 'express';
import { GetPopularProductsRequest } from '@/application/products/get-popular-products/get-popular-products.model';
import { parsePositiveInt } from '@/infrastructure/utils';

/** Builds the popular-products request from query params. */
export function getPopularProductsRequest(req: Request): GetPopularProductsRequest {
  return {
    limit: parsePositiveInt(req.query.limit, 10),
  };
}
