import { Request } from 'express';
import { CreateCategoryDTO } from '@/application/categories/create-category/create-category.model';

/** Builds the create-category DTO from the HTTP request. */
export function createCategoryRequest(req: Request): CreateCategoryDTO {
  return {
    name: req.body.name,
    description: req.body.description ?? null,
    color: req.body.color ?? null,
    icon: req.body.icon ?? null,
    imageUrl: req.body.imageUrl ?? null,
    createdBy: req.user!.sub,
  };
}
