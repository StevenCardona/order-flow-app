import { NextFunction, Request, Response } from 'express';
import { CreateClientUseCase } from '@/application/clients/create-client/create-client.usecase';
import { GetClientByIdUseCase } from '@/application/clients/get-client-by-id/get-client-by-id.usecase';
import { GetClientListUseCase } from '@/application/clients/get-client-list/get-client-list.usecase';
import { GetClientOrdersUseCase } from '@/application/clients/get-client-orders/get-client-orders.usecase';
import { GetClientsPaginatedRequest } from '@/application/clients/get-clients-paginated/get-clients-paginated.model';
import { GetClientsPaginatedUseCase } from '@/application/clients/get-clients-paginated/get-clients-paginated.usecase';
import { UpdateClientDTO } from '@/application/clients/update-client/update-client.model';
import { UpdateClientUseCase } from '@/application/clients/update-client/update-client.usecase';
import { isValidGender, parseOptionalBoolean, parsePositiveInt } from '@/infrastructure/utils';
import type { ClientGender } from '@/persistence/types/constants/client-gender';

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
      const activeOnly = parseOptionalBoolean(req.query.isActive) === true;
      const result = await this.getClientListUseCase.execute(activeOnly);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getClientsPaginated = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const isActive = parseOptionalBoolean(req.query.isActive);
      const canRemarketing = parseOptionalBoolean(req.query.canRemarketing);
      const city =
        typeof req.query.city === 'string' && req.query.city.trim() !== ''
          ? req.query.city.trim()
          : undefined;
      const gender =
        typeof req.query.gender === 'string' && isValidGender(req.query.gender)
          ? (req.query.gender as ClientGender)
          : undefined;

      const request: GetClientsPaginatedRequest = {
        page: parsePositiveInt(req.query.page, 1),
        pageSize: parsePositiveInt(req.query.pageSize, 10),
        order: req.query.order === 'asc' || req.query.order === 'desc' ? req.query.order : undefined,
        orderBy: typeof req.query.orderBy === 'string' ? req.query.orderBy : undefined,
        searchTerm: typeof req.query.searchTerm === 'string' ? req.query.searchTerm : undefined,
      };

      if (
        isActive !== undefined ||
        canRemarketing !== undefined ||
        gender !== undefined ||
        city !== undefined
      ) {
        request.filters = {};
        if (isActive !== undefined) {
          request.filters.isActive = isActive;
        }
        if (canRemarketing !== undefined) {
          request.filters.canRemarketing = canRemarketing;
        }
        if (gender !== undefined) {
          request.filters.gender = gender;
        }
        if (city !== undefined) {
          request.filters.city = city;
        }
      }

      const result = await this.getClientsPaginatedUseCase.execute(request);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getClientById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const result = await this.getClientByIdUseCase.execute(id);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getClientOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const result = await this.getClientOrdersUseCase.execute(id);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  createClient = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.createClientUseCase.execute({
        fullName: req.body.fullName,
        document: req.body.document ?? null,
        cellphone: req.body.cellphone ?? null,
        gender: req.body.gender ?? null,
        email: req.body.email ?? null,
        city: req.body.city ?? null,
        howMeetUs: req.body.howMeetUs ?? null,
        canRemarketing: req.body.canRemarketing,
        createdBy: req.user!.sub,
      });
      return res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  updateClient = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const payload: UpdateClientDTO = {
        updatedBy: req.user?.sub ?? null,
      };

      if (req.body.fullName !== undefined) {
        payload.fullName = req.body.fullName;
      }
      if (req.body.cellphone !== undefined) {
        payload.cellphone = req.body.cellphone ?? null;
      }
      if (req.body.gender !== undefined) {
        payload.gender = req.body.gender ?? null;
      }
      if (req.body.email !== undefined) {
        payload.email = req.body.email ?? null;
      }
      if (req.body.city !== undefined) {
        payload.city = req.body.city ?? null;
      }
      if (req.body.howMeetUs !== undefined) {
        payload.howMeetUs = req.body.howMeetUs ?? null;
      }
      if (req.body.isActive !== undefined) {
        payload.isActive = req.body.isActive;
      }
      if (req.body.canRemarketing !== undefined) {
        payload.canRemarketing = req.body.canRemarketing;
      }

      const result = await this.updateClientUseCase.execute(id, payload);
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };
}
