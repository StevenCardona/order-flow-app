import { Request } from 'express';
import { CreateShippingMethodDTO } from '@/application/shipping-methods/create-shipping-method/create-shipping-method.model';

/** Builds the create-shipping-method DTO from the HTTP request. */
export function createShippingMethodRequest(req: Request): CreateShippingMethodDTO {
  return {
    name: req.body.name,
    description: req.body.description ?? null,
    estimatedTime: req.body.estimatedTime ?? null,
    price: String(req.body.price),
    shippingCompany: req.body.shippingCompany ?? null,
    notes: req.body.notes ?? null,
    createdBy: req.user!.sub,
  };
}
