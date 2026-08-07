import { NextFunction, Request, Response } from 'express';
import { CreateProductUseCase } from '@/application/products/create-product/create-product.usecase';
import { GetPopularProductsUseCase } from '@/application/products/get-popular-products/get-popular-products.usecase';
import { GetProductByIdUseCase } from '@/application/products/get-product-by-id/get-product-by-id.usecase';
import { GetProductListUseCase } from '@/application/products/get-product-list/get-product-list.usecase';
import { GetProductsPaginatedUseCase } from '@/application/products/get-products-paginated/get-products-paginated.usecase';
import { UpdateProductUseCase } from '@/application/products/update-product/update-product.usecase';
import { toPopularProductResponse } from './output/popular-product.mapper';
import { toProductResponse } from './output/product.mapper';
import { createProductRequest } from './request/create-product.request';
import { getPopularProductsRequest } from './request/get-popular-products.request';
import { getProductByIdRequest } from './request/get-product-by-id.request';
import { getProductsListRequest } from './request/get-products-list.request';
import { getProductsPaginatedRequest } from './request/get-products-paginated.request';
import { updateProductRequest } from './request/update-product.request';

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
      const activeOnly = getProductsListRequest(req);
      const result = await this.getProductListUseCase.execute(activeOnly);
      const data = result.map(toProductResponse);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getProductsPaginated = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = getProductsPaginatedRequest(req);
      const result = await this.getProductsPaginatedUseCase.execute(request);
      const data = { ...result, data: result.data.map(toProductResponse) };
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getPopularProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = getPopularProductsRequest(req);
      const result = await this.getPopularProductsUseCase.execute(request);
      const data = result.map(toPopularProductResponse);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getProductById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = getProductByIdRequest(req);
      const result = await this.getProductByIdUseCase.execute(id);
      const data = toProductResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  createProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = createProductRequest(req);
      const result = await this.createProductUseCase.execute(request);
      const data = toProductResponse(result);
      return res.status(201).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id, payload } = updateProductRequest(req);
      const result = await this.updateProductUseCase.execute(id, payload);
      const data = toProductResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };
}
