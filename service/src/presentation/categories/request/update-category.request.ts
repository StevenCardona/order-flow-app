import { Request } from 'express';
import { UpdateCategoryDTO } from '@/application/categories/update-category/update-category.model';

export interface UpdateCategoryRequest {
  id: string;
  payload: UpdateCategoryDTO;
}

/** Builds the category id + update DTO from the HTTP request. */
export function updateCategoryRequest(req: Request): UpdateCategoryRequest {
  const payload: UpdateCategoryDTO = {
    updatedBy: req.user?.sub ?? null,
  };

  if (req.body.name !== undefined) {
    payload.name = req.body.name;
  }
  if (req.body.description !== undefined) {
    payload.description = req.body.description ?? null;
  }
  if (req.body.color !== undefined) {
    payload.color = req.body.color ?? null;
  }
  if (req.body.icon !== undefined) {
    payload.icon = req.body.icon ?? null;
  }
  if (req.body.imageUrl !== undefined) {
    payload.imageUrl = req.body.imageUrl ?? null;
  }
  if (req.body.isActive !== undefined) {
    payload.isActive = req.body.isActive;
  }

  return {
    id: String(req.params.id),
    payload,
  };
}
