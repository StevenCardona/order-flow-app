import { NextFunction, Request, Response } from 'express';
import { CancelOrderUseCase } from '@/application/orders/cancel-order/cancel-order.usecase';
import { CreateOrderUseCase } from '@/application/orders/create-order/create-order.usecase';
import { GetOrderByIdUseCase } from '@/application/orders/get-order-by-id/get-order-by-id.usecase';
import { GetOrderListUseCase } from '@/application/orders/get-order-list/get-order-list.usecase';
import { GetOrdersPaginatedUseCase } from '@/application/orders/get-orders-paginated/get-orders-paginated.usecase';
import { UpdateOrderUseCase } from '@/application/orders/update-order/update-order.usecase';
import { toOrderListResponse, toOrderResponse } from './output/order.mapper';
import { cancelOrderRequest } from './request/cancel-order.request';
import { createOrderRequest } from './request/create-order.request';
import { getOrderByIdRequest } from './request/get-order-by-id.request';
import { getOrdersListRequest } from './request/get-orders-list.request';
import { getOrdersPaginatedRequest } from './request/get-orders-paginated.request';
import { updateOrderRequest } from './request/update-order.request';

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
      const activeOnly = getOrdersListRequest(req);
      const result = await this.getOrderListUseCase.execute(activeOnly);
      const data = result.map(toOrderListResponse);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getOrdersPaginated = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = getOrdersPaginatedRequest(req);
      const result = await this.getOrdersPaginatedUseCase.execute(request);
      const data = { ...result, data: result.data.map(toOrderListResponse) };
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getOrderById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = getOrderByIdRequest(req);
      const result = await this.getOrderByIdUseCase.execute(id);
      const data = toOrderResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = createOrderRequest(req);
      const result = await this.createOrderUseCase.execute(request);
      const data = toOrderResponse(result);
      return res.status(201).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  updateOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id, payload } = updateOrderRequest(req);
      const result = await this.updateOrderUseCase.execute(id, payload);
      const data = toOrderResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  cancelOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id, payload } = cancelOrderRequest(req);
      const result = await this.cancelOrderUseCase.execute(id, payload);
      const data = toOrderResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };
}
