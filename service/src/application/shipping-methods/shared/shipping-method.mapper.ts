import { ShippingMethodWithInclude } from '@/persistence/repositories/shipping/shipping-method/shipping-method.include';
import { ShippingMethodResponseDTO } from './shipping-method.response';

/**
 * Maps a shipping method entity to ShippingMethodResponseDTO.
 * Converts Decimal price to string for JSON-safe responses.
 */
export function toShippingMethodResponse(
  shippingMethod: ShippingMethodWithInclude,
): ShippingMethodResponseDTO {
  return {
    id: shippingMethod.id,
    name: shippingMethod.name,
    description: shippingMethod.description,
    estimatedTime: shippingMethod.estimatedTime,
    price: shippingMethod.price.toString(),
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
