export interface Category {
  id: string;
  name: string;
  description: string | null;
  color: string | null;
  icon: string | null;
  isActive: boolean;
  imageUrl: string | null;
  createdBy: string;
  createdByName: string | null;
  createdAt: Date;
  updatedBy: string | null;
  updatedByName: string | null;
  updatedAt: Date | null;
}

export interface CreateCategoryDTO {
  name: string;
  description: string | null;
  color: string | null;
  icon: string | null;
  imageUrl: string | null;
}

export interface UpdateCategoryDTO {
  name?: string;
  description?: string | null;
  color?: string | null;
  icon?: string | null;
  imageUrl?: string | null;
  isActive?: boolean;
}
