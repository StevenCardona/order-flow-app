import { NextFunction, Request, Response } from 'express';
import { CreateCategoryUseCase } from '@/application/categories/create-category/create-category.usecase';
import { GetCategoryByIdUseCase } from '@/application/categories/get-category-by-id/get-category-by-id.usecase';
import { GetCategoryListUseCase } from '@/application/categories/get-category-list/get-category-list.usecase';
import { UpdateCategoryUseCase } from '@/application/categories/update-category/update-category.usecase';
import { toCategoryResponse } from './output/category.mapper';
import { createCategoryRequest } from './request/create-category.request';
import { getCategoriesListRequest } from './request/get-categories-list.request';
import { getCategoryByIdRequest } from './request/get-category-by-id.request';
import { updateCategoryRequest } from './request/update-category.request';

export class CategoriesController {
  constructor(
    private readonly getCategoryListUseCase: GetCategoryListUseCase,
    private readonly getCategoryByIdUseCase: GetCategoryByIdUseCase,
    private readonly createCategoryUseCase: CreateCategoryUseCase,
    private readonly updateCategoryUseCase: UpdateCategoryUseCase,
  ) {}

  getCategoriesList = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const activeOnly = getCategoriesListRequest(req);
      const result = await this.getCategoryListUseCase.execute(activeOnly);
      const data = result.map(toCategoryResponse);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getCategoryById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = getCategoryByIdRequest(req);
      const result = await this.getCategoryByIdUseCase.execute(id);
      const data = toCategoryResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  createCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = createCategoryRequest(req);
      const result = await this.createCategoryUseCase.execute(request);
      const data = toCategoryResponse(result);
      return res.status(201).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  updateCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id, payload } = updateCategoryRequest(req);
      const result = await this.updateCategoryUseCase.execute(id, payload);
      const data = toCategoryResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };
}
