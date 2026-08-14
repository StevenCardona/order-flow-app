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
  createdByName: string | null;
  createdAt: Date;
  updatedBy: string | null;
  updatedByName: string | null;
  updatedAt: Date | null;
}

export interface CreateShippingMethodDTO {
  name: string;
  description?: string | null;
  estimatedTime?: string | null;
  price: string;
  shippingCompany?: string | null;
  notes?: string | null;
}

export interface UpdateShippingMethodDTO {
  name?: string;
  description?: string | null;
  estimatedTime?: string | null;
  price?: string;
  notes?: string | null;
  isActive?: boolean;
}
