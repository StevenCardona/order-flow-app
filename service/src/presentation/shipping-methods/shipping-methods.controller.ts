import { NextFunction, Request, Response } from 'express';
import { CreateShippingMethodUseCase } from '@/application/shipping-methods/create-shipping-method/create-shipping-method.usecase';
import { GetShippingMethodByIdUseCase } from '@/application/shipping-methods/get-shipping-method-by-id/get-shipping-method-by-id.usecase';
import { GetShippingMethodListUseCase } from '@/application/shipping-methods/get-shipping-method-list/get-shipping-method-list.usecase';
import { GetShippingMethodsPaginatedRequest } from '@/application/shipping-methods/get-shipping-methods-paginated/get-shipping-methods-paginated.model';
import { GetShippingMethodsPaginatedUseCase } from '@/application/shipping-methods/get-shipping-methods-paginated/get-shipping-methods-paginated.usecase';
import { UpdateShippingMethodDTO } from '@/application/shipping-methods/update-shipping-method/update-shipping-method.model';
import { UpdateShippingMethodUseCase } from '@/application/shipping-methods/update-shipping-method/update-shipping-method.usecase';
import { parseOptionalBoolean, parsePositiveInt } from '@/infrastructure/utils';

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
      const activeOnly = parseOptionalBoolean(req.query.isActive) === true;
      const result = await this.getShippingMethodListUseCase.execute(activeOnly);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getShippingMethodsPaginated = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const isActive = parseOptionalBoolean(req.query.isActive);
      const shippingCompany =
        typeof req.query.shippingCompany === 'string' && req.query.shippingCompany.trim() !== ''
          ? req.query.shippingCompany
          : undefined;

      const request: GetShippingMethodsPaginatedRequest = {
        page: parsePositiveInt(req.query.page, 1),
        pageSize: parsePositiveInt(req.query.pageSize, 10),
        order: req.query.order === 'asc' || req.query.order === 'desc' ? req.query.order : undefined,
        orderBy: typeof req.query.orderBy === 'string' ? req.query.orderBy : undefined,
        searchTerm: typeof req.query.searchTerm === 'string' ? req.query.searchTerm : undefined,
      };

      if (isActive !== undefined || shippingCompany !== undefined) {
        request.filters = {};
        if (isActive !== undefined) {
          request.filters.isActive = isActive;
        }
        if (shippingCompany !== undefined) {
          request.filters.shippingCompany = shippingCompany;
        }
      }

      const result = await this.getShippingMethodsPaginatedUseCase.execute(request);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getShippingMethodById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const result = await this.getShippingMethodByIdUseCase.execute(id);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  createShippingMethod = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.createShippingMethodUseCase.execute({
        name: req.body.name,
        description: req.body.description ?? null,
        estimatedTime: req.body.estimatedTime ?? null,
        price: String(req.body.price),
        shippingCompany: req.body.shippingCompany ?? null,
        notes: req.body.notes ?? null,
        createdBy: req.user!.sub,
      });
      return res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  updateShippingMethod = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const payload: UpdateShippingMethodDTO = {
        updatedBy: req.user?.sub ?? null,
      };

      if (req.body.name !== undefined) {
        payload.name = req.body.name;
      }
      if (req.body.description !== undefined) {
        payload.description = req.body.description ?? null;
      }
      if (req.body.estimatedTime !== undefined) {
        payload.estimatedTime = req.body.estimatedTime ?? null;
      }
      if (req.body.price !== undefined) {
        payload.price = String(req.body.price);
      }
      if (req.body.notes !== undefined) {
        payload.notes = req.body.notes ?? null;
      }
      if (req.body.isActive !== undefined) {
        payload.isActive = req.body.isActive;
      }

      const result = await this.updateShippingMethodUseCase.execute(id, payload);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };
}
