import { Request } from 'express';
import { CancelOrderDTO } from '@/application/orders/cancel-order/cancel-order.model';

export interface CancelOrderRequest {
  id: string;
  payload: CancelOrderDTO;
}

/** Builds the order id + cancel DTO from the HTTP request. */
export function cancelOrderRequest(req: Request): CancelOrderRequest {
  return {
    id: String(req.params.id),
    payload: {
      reason: req.body.reason,
      updatedBy: req.user?.sub ?? null,
    },
  };
}
