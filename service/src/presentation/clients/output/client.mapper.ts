import type { Client } from '@/domain/clients/client.entity';
import { toOrderResponse } from '@/presentation/orders/output/order.mapper';
import { ClientResponseDTO, ClientWithOrdersResponseDTO } from './client.response';

/**
 * Maps a domain client to the API response DTO.
 */
export function toClientResponse(client: Client): ClientResponseDTO {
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
 * Maps a domain client with nested orders to the API response DTO.
 */
export function toClientWithOrdersResponse(client: Client): ClientWithOrdersResponseDTO {
  return {
    ...toClientResponse(client),
    orders: (client.orders ?? []).map(toOrderResponse),
  };
}
