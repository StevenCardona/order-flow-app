import { NextFunction, Request, Response } from 'express';
import { CreateProductUseCase } from '@/application/products/create-product/create-product.usecase';
import { GetPopularProductsUseCase } from '@/application/products/get-popular-products/get-popular-products.usecase';
import { GetProductByIdUseCase } from '@/application/products/get-product-by-id/get-product-by-id.usecase';
import { GetProductListUseCase } from '@/application/products/get-product-list/get-product-list.usecase';
import { GetProductsPaginatedRequest } from '@/application/products/get-products-paginated/get-products-paginated.model';
import { GetProductsPaginatedUseCase } from '@/application/products/get-products-paginated/get-products-paginated.usecase';
import { UpdateProductDTO } from '@/application/products/update-product/update-product.model';
import { UpdateProductUseCase } from '@/application/products/update-product/update-product.usecase';
import { parseOptionalBoolean, parsePositiveInt } from '@/infrastructure/utils';

export class ProductsController {
  constructor(
    private readonly getProductListUseCase: GetProductListUseCase,
    private readonly getProductsPaginatedUseCase: GetProductsPaginatedUseCase,
    private readonly getPopularProductsUseCase: GetPopularProductsUseCase,
    private readonly getProductByIdUseCase: GetProductByIdUseCase,
    private readonly createProductUseCase: CreateProductUseCase,
    private readonly updateProductUseCase: UpdateProductUseCase,
  ) {}

  getProductsList = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const activeOnly = parseOptionalBoolean(req.query.isActive) === true;
      const result = await this.getProductListUseCase.execute(activeOnly);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getProductsPaginated = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const isActive = parseOptionalBoolean(req.query.isActive);
      const categoryId =
        typeof req.query.categoryId === 'string' && req.query.categoryId.trim() !== ''
          ? req.query.categoryId
          : undefined;

      const request: GetProductsPaginatedRequest = {
        page: parsePositiveInt(req.query.page, 1),
        pageSize: parsePositiveInt(req.query.pageSize, 10),
        order: req.query.order === 'asc' || req.query.order === 'desc' ? req.query.order : undefined,
        orderBy: typeof req.query.orderBy === 'string' ? req.query.orderBy : undefined,
        searchTerm: typeof req.query.searchTerm === 'string' ? req.query.searchTerm : undefined,
      };

      if (isActive !== undefined || categoryId !== undefined) {
        request.filters = {};
        if (isActive !== undefined) {
          request.filters.isActive = isActive;
        }
        if (categoryId !== undefined) {
          request.filters.categoryId = categoryId;
        }
      }

      const result = await this.getProductsPaginatedUseCase.execute(request);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getPopularProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.getPopularProductsUseCase.execute({
        limit: parsePositiveInt(req.query.limit, 10),
      });
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getProductById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const result = await this.getProductByIdUseCase.execute(id);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  createProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.createProductUseCase.execute({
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
      });
      return res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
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

      const result = await this.updateProductUseCase.execute(id, payload);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };
}
