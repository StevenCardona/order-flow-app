import { Request } from 'express';
import { UpdateShippingMethodDTO } from '@/application/shipping-methods/update-shipping-method/update-shipping-method.model';

export interface UpdateShippingMethodRequest {
  id: string;
  payload: UpdateShippingMethodDTO;
}

/** Builds the shipping-method id + update DTO from the HTTP request. */
export function updateShippingMethodRequest(req: Request): UpdateShippingMethodRequest {
  const payload: UpdateShippingMethodDTO = {
    updatedBy: req.user?.sub ?? null,
  };

  if (req.body.name !== undefined) {
    payload.name = req.body.name;
  }
  if (req.body.description !== undefined) {
    payload.description = req.body.description ?? null;
  }
  if (req.body.estimatedTime !== undefined) {
    payload.estimatedTime = req.body.estimatedTime ?? null;
  }
  if (req.body.price !== undefined) {
    payload.price = String(req.body.price);
  }
  if (req.body.notes !== undefined) {
    payload.notes = req.body.notes ?? null;
  }
  if (req.body.isActive !== undefined) {
    payload.isActive = req.body.isActive;
  }

  return {
    id: String(req.params.id),
    payload,
  };
}
