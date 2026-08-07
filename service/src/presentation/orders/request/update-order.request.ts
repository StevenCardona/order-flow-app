import { Request } from 'express';
import { UpdateOrderDTO } from '@/application/orders/update-order/update-order.model';

export interface UpdateOrderRequest {
  id: string;
  payload: UpdateOrderDTO;
}

/** Builds the order id + update DTO from the HTTP request. */
export function updateOrderRequest(req: Request): UpdateOrderRequest {
  const payload: UpdateOrderDTO = {
    updatedBy: req.user?.sub ?? null,
  };

  if (req.body.clientId !== undefined) payload.clientId = req.body.clientId;
  if (req.body.shippingMethodId !== undefined) {
    payload.shippingMethodId = req.body.shippingMethodId ?? null;
  }
  if (req.body.shippingAddress !== undefined) {
    payload.shippingAddress = req.body.shippingAddress;
  }
  if (req.body.shippingAddressDetails !== undefined) {
    payload.shippingAddressDetails = req.body.shippingAddressDetails ?? null;
  }
  if (req.body.paymentMethod !== undefined) {
    payload.paymentMethod = req.body.paymentMethod;
  }
  if (req.body.status !== undefined) payload.status = req.body.status;
  if (req.body.notes !== undefined) payload.notes = req.body.notes ?? null;
  if (req.body.items !== undefined) payload.items = req.body.items;

  return {
    id: String(req.params.id),
    payload,
  };
}
