/** Input DTO for updating a product. */
export interface UpdateProductDTO {
  categoryId?: string;
  name?: string;
  description?: string | null;
  sku?: string;
  stock?: number;
  price?: string;
  comparedPrice?: string | null;
  weight?: string | null;
  isFragile?: boolean;
  isActive?: boolean;
  imageUrl?: string | null;
  updatedBy?: string | null;
}
