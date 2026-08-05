export interface ShippingMethod {
  id: string;
  name: string;
  description: string | null;
  estimatedTime: string | null;
  price: string;
  shippingCompany: string | null;
  notes: string | null;
  isActive: boolean;
  createdBy: string;
  createdAt: Date;
  updatedBy: string | null;
  updatedAt: Date | null;
}
