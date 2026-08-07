import { Request } from 'express';
import { UpdateProductDTO } from '@/application/products/update-product/update-product.model';

export interface UpdateProductRequest {
  id: string;
  payload: UpdateProductDTO;
}

/** Builds the product id + update DTO from the HTTP request. */
export function updateProductRequest(req: Request): UpdateProductRequest {
  const payload: UpdateProductDTO = {
    updatedBy: req.user?.sub ?? null,
  };

  if (req.body.categoryId !== undefined) {
    payload.categoryId = req.body.categoryId;
  }
  if (req.body.name !== undefined) {
    payload.name = req.body.name;
  }
  if (req.body.description !== undefined) {
    payload.description = req.body.description ?? null;
  }
  if (req.body.sku !== undefined) {
    payload.sku = req.body.sku;
  }
  if (req.body.stock !== undefined) {
    payload.stock = req.body.stock;
  }
  if (req.body.price !== undefined) {
    payload.price = String(req.body.price);
  }
  if (req.body.comparedPrice !== undefined) {
    payload.comparedPrice = req.body.comparedPrice === null ? null : String(req.body.comparedPrice);
  }
  if (req.body.weight !== undefined) {
    payload.weight = req.body.weight === null ? null : String(req.body.weight);
  }
  if (req.body.isFragile !== undefined) {
    payload.isFragile = req.body.isFragile;
  }
  if (req.body.isActive !== undefined) {
    payload.isActive = req.body.isActive;
  }
  if (req.body.imageUrl !== undefined) {
    payload.imageUrl = req.body.imageUrl ?? null;
  }

  return {
    id: String(req.params.id),
    payload,
  };
}
