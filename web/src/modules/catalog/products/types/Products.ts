export interface ProductCategorySummary {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  categoryId: string;
  category: ProductCategorySummary;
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
}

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
}
