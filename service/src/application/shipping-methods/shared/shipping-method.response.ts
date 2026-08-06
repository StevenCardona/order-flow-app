/** Shipping method API response DTO. */
export interface ShippingMethodResponseDTO {
  id: string;
  name: string;
  description: string | null;
  estimatedTime: string | null;
  price: string;
  shippingCompany: string | null;
  notes: string | null;
  isActive: boolean;

  createdBy: string;
  createdByName: string | null;
  createdAt: Date;
  updatedBy: string | null;
  updatedByName: string | null;
  updatedAt: Date | null;
}
