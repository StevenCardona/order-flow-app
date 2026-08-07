import { Request } from 'express';
import { CreateOrderDTO } from '@/application/orders/create-order/create-order.model';

/** Builds the create-order DTO from the HTTP request. */
export function createOrderRequest(req: Request): CreateOrderDTO {
  return {
    idempotencyKey: req.body.idempotencyKey,
    clientId: req.body.clientId,
    shippingMethodId: req.body.shippingMethodId ?? null,
    shippingAddress: req.body.shippingAddress,
    shippingAddressDetails: req.body.shippingAddressDetails ?? null,
    paymentMethod: req.body.paymentMethod,
    notes: req.body.notes ?? null,
    items: Array.isArray(req.body.items) ? req.body.items : [],
    createdBy: req.user!.sub,
  };
}
