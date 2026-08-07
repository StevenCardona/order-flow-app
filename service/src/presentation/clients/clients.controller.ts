import { NextFunction, Request, Response } from 'express';
import { CreateClientUseCase } from '@/application/clients/create-client/create-client.usecase';
import { GetClientByIdUseCase } from '@/application/clients/get-client-by-id/get-client-by-id.usecase';
import { GetClientListUseCase } from '@/application/clients/get-client-list/get-client-list.usecase';
import { GetClientOrdersUseCase } from '@/application/clients/get-client-orders/get-client-orders.usecase';
import { GetClientsPaginatedUseCase } from '@/application/clients/get-clients-paginated/get-clients-paginated.usecase';
import { UpdateClientUseCase } from '@/application/clients/update-client/update-client.usecase';
import { toClientResponse, toClientWithOrdersResponse } from './output/client.mapper';
import { createClientRequest } from './request/create-client.request';
import { getClientByIdRequest } from './request/get-client-by-id.request';
import { getClientOrdersRequest } from './request/get-client-orders.request';
import { getClientsListRequest } from './request/get-clients-list.request';
import { getClientsPaginatedRequest } from './request/get-clients-paginated.request';
import { updateClientRequest } from './request/update-client.request';

export class ClientsController {
  constructor(
    private readonly getClientListUseCase: GetClientListUseCase,
    private readonly getClientsPaginatedUseCase: GetClientsPaginatedUseCase,
    private readonly getClientByIdUseCase: GetClientByIdUseCase,
    private readonly getClientOrdersUseCase: GetClientOrdersUseCase,
    private readonly createClientUseCase: CreateClientUseCase,
    private readonly updateClientUseCase: UpdateClientUseCase,
  ) {}

  getClientsList = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const activeOnly = getClientsListRequest(req);
      const result = await this.getClientListUseCase.execute(activeOnly);
      const data = result.map(toClientResponse);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getClientsPaginated = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = getClientsPaginatedRequest(req);
      const result = await this.getClientsPaginatedUseCase.execute(request);
      const data = { ...result, data: result.data.map(toClientResponse) };
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getClientById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = getClientByIdRequest(req);
      const result = await this.getClientByIdUseCase.execute(id);
      const data = toClientResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  getClientOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = getClientOrdersRequest(req);
      const result = await this.getClientOrdersUseCase.execute(id);
      const data = toClientWithOrdersResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  createClient = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const request = createClientRequest(req);
      const result = await this.createClientUseCase.execute(request);
      const data = toClientResponse(result);
      return res.status(201).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };

  updateClient = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id, payload } = updateClientRequest(req);
      const result = await this.updateClientUseCase.execute(id, payload);
      const data = toClientResponse(result);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  };
}
