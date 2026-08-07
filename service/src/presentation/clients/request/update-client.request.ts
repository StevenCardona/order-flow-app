import { Request } from 'express';
import { UpdateClientDTO } from '@/application/clients/update-client/update-client.model';

export interface UpdateClientRequest {
  id: string;
  payload: UpdateClientDTO;
}

/** Builds the client id + update DTO from the HTTP request. */
export function updateClientRequest(req: Request): UpdateClientRequest {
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

  return {
    id: String(req.params.id),
    payload,
  };
}
