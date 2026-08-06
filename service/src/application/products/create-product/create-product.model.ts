/** Input DTO for creating a product. */
export interface CreateProductDTO {
  categoryId: string;
  name: string;
  description?: string | null;
  sku: string;
  stock?: number;
  price: string;
  comparedPrice?: string | null;
  weight?: string | null;
  isFragile?: boolean;
  imageUrl?: string | null;
  createdBy: string;
}
