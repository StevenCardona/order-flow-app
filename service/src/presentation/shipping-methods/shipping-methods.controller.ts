import { NextFunction, Request, Response } from 'express';
import { CreateShippingMethodUseCase } from '@/application/shipping-methods/create-shipping-method/create-shipping-method.usecase';
import { GetShippingMethodByIdUseCase } from '@/application/shipping-methods/get-shipping-method-by-id/get-shipping-method-by-id.usecase';
import { GetShippingMethodListUseCase } from '@/application/shipping-methods/get-shipping-method-list/get-shipping-method-list.usecase';
import { GetShippingMethodsPaginatedUseCase } from '@/application/shipping-methods/get-shipping-methods-paginated/get-shipping-methods-paginated.usecase';
import { UpdateShippingMethodUseCase } from '@/application/shipping-methods/update-shipping-method/update-shipping-method.usecase';
import { toShippingMethodResponse } from './output/shipping-method.mapper';
import { createShippingMethodRequest } from './request/create-shipping-method.request';
import { getShippingMethodByIdRequest } from './request/get-shipping-method-by-id.request';
import { getShippingMethodsListRequest } from './request/get-shipping-methods-list.request';
import { getShippingMethodsPaginatedRequest } from './request/get-shipping-methods-paginated.request';
import { updateShippingMethodRequest } from './request/update-shipping-method.request';

export class ShippingMethodsController {
  constructor(
    private readonly getShippingMethodListUseCase: GetShippingMethodListUseCase,
    private readonly getShippingMethodsPaginatedUseCase: GetShippingMethodsPaginatedUseCase,
    private readonly getShippingMethodByIdUseCase: GetShippingMethodByIdUseCase,
    private readonly createShippingMethodUseCase: CreateShippingMethodUseCase,
    private readonly updateShippingMethodUseCase: UpdateShippingMethodUseCase,
  ) {}

  getShippingMethodsList = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const activeOnly = getShippingMethodsListRequest(req);
      const result = await this.getShippingMethodListUseCase.execute(activeOnly);
      const data = result.map(toShippingMethodResponse);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getShippingMethodsPaginated = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = getShippingMethodsPaginatedRequest(req);
      const result = await this.getShippingMethodsPaginatedUseCase.execute(request);
      const data = {
        ...result,
        data: result.data.map(toShippingMethodResponse),
      };
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getShippingMethodById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = getShippingMethodByIdRequest(req);
      const result = await this.getShippingMethodByIdUseCase.execute(id);
      const data = toShippingMethodResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  createShippingMethod = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = createShippingMethodRequest(req);
      const result = await this.createShippingMethodUseCase.execute(request);
      const data = toShippingMethodResponse(result);
      return res.status(201).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  updateShippingMethod = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id, payload } = updateShippingMethodRequest(req);
      const result = await this.updateShippingMethodUseCase.execute(id, payload);
      const data = toShippingMethodResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };
}
