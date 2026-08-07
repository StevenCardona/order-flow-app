import { Request } from 'express';
import { GetOrdersPaginatedRequest } from '@/application/orders/get-orders-paginated/get-orders-paginated.model';
import {
  parseOrderStatus,
  parsePaymentMethod,
  parsePositiveInt,
} from '@/infrastructure/utils';

/** Builds the pagination + filters payload for the orders paginated use case. */
export function getOrdersPaginatedRequest(req: Request): GetOrdersPaginatedRequest {
  const status = parseOrderStatus(req.query.status);
  const paymentMethod = parsePaymentMethod(req.query.paymentMethod);
  const shippingMethodId =
    typeof req.query.shippingMethodId === 'string' && req.query.shippingMethodId.trim() !== ''
      ? req.query.shippingMethodId
      : undefined;

  const request: GetOrdersPaginatedRequest = {
    page: parsePositiveInt(req.query.page, 1),
    pageSize: parsePositiveInt(req.query.pageSize, 10),
    order: req.query.order === 'asc' || req.query.order === 'desc' ? req.query.order : undefined,
    orderBy: typeof req.query.orderBy === 'string' ? req.query.orderBy : undefined,
    searchTerm: typeof req.query.searchTerm === 'string' ? req.query.searchTerm : undefined,
  };

  if (status !== undefined || paymentMethod !== undefined || shippingMethodId !== undefined) {
    request.filters = {};
    if (status !== undefined) request.filters.status = status;
    if (paymentMethod !== undefined) request.filters.paymentMethod = paymentMethod;
    if (shippingMethodId !== undefined) request.filters.shippingMethodId = shippingMethodId;
  }

  return request;
}
