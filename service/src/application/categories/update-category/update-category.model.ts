export interface UpdateCategoryDTO {
  name?: string;
  description?: string | null;
  color?: string | null;
  icon?: string | null;
  imageUrl?: string | null;
  isActive?: boolean;
  updatedBy?: string | null;
}
