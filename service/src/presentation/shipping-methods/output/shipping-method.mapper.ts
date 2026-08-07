import type { ShippingMethod } from '@/domain/shipping-methods/shipping-method.entity';
import { ShippingMethodResponseDTO } from './shipping-method.response';

/**
 * Maps a domain shipping method to ShippingMethodResponseDTO.
 */
export function toShippingMethodResponse(
  shippingMethod: ShippingMethod,
): ShippingMethodResponseDTO {
  return {
    id: shippingMethod.id,
    name: shippingMethod.name,
    description: shippingMethod.description,
    estimatedTime: shippingMethod.estimatedTime,
    price: shippingMethod.price,
    shippingCompany: shippingMethod.shippingCompany,
    notes: shippingMethod.notes,
    isActive: shippingMethod.isActive,
    createdBy: shippingMethod.createdBy,
    createdByName: shippingMethod.createdByUser?.username || null,
    createdAt: shippingMethod.createdAt,
    updatedBy: shippingMethod.updatedBy,
    updatedByName: shippingMethod.updatedByUser?.username || null,
    updatedAt: shippingMethod.updatedAt,
  };
}
