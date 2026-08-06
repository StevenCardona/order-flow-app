/** Payload from the HTTP request to create a category. */
export interface CreateCategoryDTO {
  name: string;
  description?: string | null;
  color?: string | null;
  icon?: string | null;
  imageUrl?: string | null;
  createdBy: string;
}
