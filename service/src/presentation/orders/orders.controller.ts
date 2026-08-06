import { NextFunction, Request, Response } from 'express';
import { CancelOrderUseCase } from '@/application/orders/cancel-order/cancel-order.usecase';
import { CreateOrderUseCase } from '@/application/orders/create-order/create-order.usecase';
import { GetOrderByIdUseCase } from '@/application/orders/get-order-by-id/get-order-by-id.usecase';
import { GetOrderListUseCase } from '@/application/orders/get-order-list/get-order-list.usecase';
import { GetOrdersPaginatedRequest } from '@/application/orders/get-orders-paginated/get-orders-paginated.model';
import { GetOrdersPaginatedUseCase } from '@/application/orders/get-orders-paginated/get-orders-paginated.usecase';
import { UpdateOrderDTO } from '@/application/orders/update-order/update-order.model';
import { UpdateOrderUseCase } from '@/application/orders/update-order/update-order.usecase';
import {
  parseOptionalBoolean,
  parseOrderStatus,
  parsePaymentMethod,
  parsePositiveInt,
} from '@/infrastructure/utils';

export class OrdersController {
  constructor(
    private readonly getOrderListUseCase: GetOrderListUseCase,
    private readonly getOrdersPaginatedUseCase: GetOrdersPaginatedUseCase,
    private readonly getOrderByIdUseCase: GetOrderByIdUseCase,
    private readonly createOrderUseCase: CreateOrderUseCase,
    private readonly updateOrderUseCase: UpdateOrderUseCase,
    private readonly cancelOrderUseCase: CancelOrderUseCase,
  ) {}

  getOrdersList = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const activeOnly = parseOptionalBoolean(req.query.isActive) === true;
      const result = await this.getOrderListUseCase.execute(activeOnly);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getOrdersPaginated = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const status = parseOrderStatus(req.query.status);
      const paymentMethod = parsePaymentMethod(req.query.paymentMethod);
      const shippingMethodId =
        typeof req.query.shippingMethodId === 'string' && req.query.shippingMethodId.trim() !== ''
          ? req.query.shippingMethodId
          : undefined;

      const request: GetOrdersPaginatedRequest = {
        page: parsePositiveInt(req.query.page, 1),
        pageSize: parsePositiveInt(req.query.pageSize, 10),
        order: req.query.order === 'asc' || req.query.order === 'desc' ? req.query.order : undefined,
        orderBy: typeof req.query.orderBy === 'string' ? req.query.orderBy : undefined,
        searchTerm: typeof req.query.searchTerm === 'string' ? req.query.searchTerm : undefined,
      };

      if (status !== undefined || paymentMethod !== undefined || shippingMethodId !== undefined) {
        request.filters = {};
        if (status !== undefined) request.filters.status = status;
        if (paymentMethod !== undefined) request.filters.paymentMethod = paymentMethod;
        if (shippingMethodId !== undefined) request.filters.shippingMethodId = shippingMethodId;
      }

      const result = await this.getOrdersPaginatedUseCase.execute(request);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getOrderById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const result = await this.getOrderByIdUseCase.execute(id);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.createOrderUseCase.execute({
        idempotencyKey: req.body.idempotencyKey,
        clientId: req.body.clientId,
        shippingMethodId: req.body.shippingMethodId ?? null,
        shippingAddress: req.body.shippingAddress,
        shippingAddressDetails: req.body.shippingAddressDetails ?? null,
        paymentMethod: req.body.paymentMethod,
        notes: req.body.notes ?? null,
        items: Array.isArray(req.body.items) ? req.body.items : [],
        createdBy: req.user!.sub,
      });
      return res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  updateOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const payload: UpdateOrderDTO = {
        updatedBy: req.user?.sub ?? null,
      };

      if (req.body.clientId !== undefined) payload.clientId = req.body.clientId;
      if (req.body.shippingMethodId !== undefined) {
        payload.shippingMethodId = req.body.shippingMethodId ?? null;
      }
      if (req.body.shippingAddress !== undefined) {
        payload.shippingAddress = req.body.shippingAddress;
      }
      if (req.body.shippingAddressDetails !== undefined) {
        payload.shippingAddressDetails = req.body.shippingAddressDetails ?? null;
      }
      if (req.body.paymentMethod !== undefined) {
        payload.paymentMethod = req.body.paymentMethod;
      }
      if (req.body.status !== undefined) payload.status = req.body.status;
      if (req.body.notes !== undefined) payload.notes = req.body.notes ?? null;
      if (req.body.items !== undefined) payload.items = req.body.items;

      const result = await this.updateOrderUseCase.execute(id, payload);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  cancelOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const result = await this.cancelOrderUseCase.execute(id, {
        reason: req.body.reason,
        updatedBy: req.user?.sub ?? null,
      });
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };
}
