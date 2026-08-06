/** Input DTO for creating a shipping method. */
export interface CreateShippingMethodDTO {
  name: string;
  description?: string | null;
  estimatedTime?: string | null;
  price: string;
  shippingCompany?: string | null;
  notes?: string | null;
  createdBy: string;
}
