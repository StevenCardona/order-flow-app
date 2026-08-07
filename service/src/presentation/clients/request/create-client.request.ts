import { Request } from 'express';
import { CreateClientDTO } from '@/application/clients/create-client/create-client.model';

/** Builds the create-client DTO from the HTTP request. */
export function createClientRequest(req: Request): CreateClientDTO {
  return {
    fullName: req.body.fullName,
    document: req.body.document ?? null,
    cellphone: req.body.cellphone ?? null,
    gender: req.body.gender ?? null,
    email: req.body.email ?? null,
    city: req.body.city ?? null,
    howMeetUs: req.body.howMeetUs ?? null,
    canRemarketing: req.body.canRemarketing,
    createdBy: req.user!.sub,
  };
}
