import { NextFunction, Request, Response } from 'express';
import { CreateCategoryUseCase } from '@/application/categories/create-category/create-category.usecase';
import { GetCategoryByIdUseCase } from '@/application/categories/get-category-by-id/get-category-by-id.usecase';
import { GetCategoryListUseCase } from '@/application/categories/get-category-list/get-category-list.usecase';
import { UpdateCategoryDTO } from '@/application/categories/update-category/update-category.model';
import { UpdateCategoryUseCase } from '@/application/categories/update-category/update-category.usecase';
import { parseOptionalBoolean } from '@/infrastructure/utils';

export class CategoriesController {
  constructor(
    private readonly getCategoryListUseCase: GetCategoryListUseCase,
    private readonly getCategoryByIdUseCase: GetCategoryByIdUseCase,
    private readonly createCategoryUseCase: CreateCategoryUseCase,
    private readonly updateCategoryUseCase: UpdateCategoryUseCase,
  ) {}

  getCategoriesList = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const activeOnly = parseOptionalBoolean(req.query.isActive) === true;
      const result = await this.getCategoryListUseCase.execute(activeOnly);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getCategoryById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const result = await this.getCategoryByIdUseCase.execute(id);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  createCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.createCategoryUseCase.execute({
        name: req.body.name,
        description: req.body.description ?? null,
        color: req.body.color ?? null,
        icon: req.body.icon ?? null,
        imageUrl: req.body.imageUrl ?? null,
        createdBy: req.user!.sub,
      });
      return res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  updateCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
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

      const result = await this.updateCategoryUseCase.execute(id, payload);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };
}
