/** Partial update payload from the HTTP request for a category. */
export interface UpdateCategoryDTO {
  name?: string;
  description?: string | null;
  color?: string | null;
  icon?: string | null;
  imageUrl?: string | null;
  isActive?: boolean;
  updatedBy?: string | null;
}
