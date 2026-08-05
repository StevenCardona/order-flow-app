export interface Product {
  id: string;
  categoryId: string;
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
  createdAt: Date;
  updatedBy: string | null;
  updatedAt: Date | null;
}
