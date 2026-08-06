import { toOrderResponse } from '@/application/orders/shared/order/order.mapper';
import {
  ClientWithInclude,
  ClientWithOrdersInclude,
} from '@/persistence/repositories/clients/client/client.include';
import { ClientResponseDTO, ClientWithOrdersResponseDTO } from './client.response';

/**
 * Maps a client persistence entity (with audit users) to the API response DTO.
 * @param client - Client row including createdBy/updatedBy user relations.
 * @returns Client response with audit usernames resolved.
 */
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

/**
 * Maps a client with nested orders to the API response DTO.
 * @param client - Client row including audit users and related orders.
 * @returns Client response extended with nested order response DTOs (client→orders).
 */
export function toClientWithOrdersResponse(client: ClientWithOrdersInclude): ClientWithOrdersResponseDTO {
  return {
    ...toClientResponse(client),
    orders: client.orders.map(toOrderResponse),
  };
}
