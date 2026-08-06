import { toOrderResponse } from '@/application/orders/shared/order.mapper';
import {
  ClientWithInclude,
  ClientWithOrdersInclude,
} from '@/persistence/repositories/clients/client/client.include';
import { ClientResponseDTO, ClientWithOrdersResponseDTO } from './client.response';

export function toClientResponse(client: ClientWithInclude): ClientResponseDTO {
  return {
    id: client.id,
    fullName: client.fullName,
    document: client.document,
    cellphone: client.cellphone,
    gender: client.gender,
    email: client.email,
    city: client.city,
    howMeetUs: client.howMeetUs,
    isActive: client.isActive,
    canRemarketing: client.canRemarketing,
    createdBy: client.createdBy,
    createdByName: client.createdByUser?.username || null,
    createdAt: client.createdAt,
    updatedBy: client.updatedBy,
    updatedByName: client.updatedByUser?.username || null,
    updatedAt: client.updatedAt,
  };
}

export function toClientWithOrdersResponse(
  client: ClientWithOrdersInclude,
): ClientWithOrdersResponseDTO {
  return {
    ...toClientResponse(client),
    orders: client.orders.map(toOrderResponse),
  };
}
