import { Request } from 'express';
import { CreateProductDTO } from '@/application/products/create-product/create-product.model';

/** Builds the create-product DTO from the HTTP request. */
export function createProductRequest(req: Request): CreateProductDTO {
  return {
    categoryId: req.body.categoryId,
    name: req.body.name,
    description: req.body.description ?? null,
    sku: req.body.sku,
    stock: req.body.stock,
    price: String(req.body.price),
    comparedPrice:
      req.body.comparedPrice === undefined || req.body.comparedPrice === null
        ? null
        : String(req.body.comparedPrice),
    weight: req.body.weight === undefined || req.body.weight === null ? null : String(req.body.weight),
    isFragile: req.body.isFragile,
    imageUrl: req.body.imageUrl ?? null,
    createdBy: req.user!.sub,
  };
}
