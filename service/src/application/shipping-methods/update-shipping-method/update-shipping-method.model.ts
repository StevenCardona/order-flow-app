/** Input DTO for updating a shipping method. */
export interface UpdateShippingMethodDTO {
  name?: string;
  description?: string | null;
  estimatedTime?: string | null;
  price?: string;
  notes?: string | null;
  isActive?: boolean;
  updatedBy?: string | null;
}
