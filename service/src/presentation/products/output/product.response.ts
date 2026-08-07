/** Nested category summary embedded in a product response. */
export interface ProductCategorySummaryDTO {
  id: string;
  name: string;
}

/** Product API response DTO. */
export interface ProductResponseDTO {
  id: string;
  categoryId: string;
  category: ProductCategorySummaryDTO;
  name: string;
  description: string | null;
  sku: string;
  stock: number;
  price: string;
  comparedPrice: string | null;
  weight: string | null;
  isFragile: boolean;
  isActive: boolean;
  imageUrl: string | null;

  createdBy: string;
  createdByName: string | null;
  createdAt: Date;
  updatedBy: string | null;
  updatedByName: string | null;
  updatedAt: Date | null;
}
