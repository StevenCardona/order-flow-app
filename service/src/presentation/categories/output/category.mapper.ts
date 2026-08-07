import type { Category } from '@/domain/categories/category.entity';
import { CategoryResponseDTO } from './category.response';

/**
 * Maps a domain category to the API response DTO.
 */
export function toCategoryResponse(category: Category): CategoryResponseDTO {
  return {
    id: category.id,
    name: category.name,
    description: category.description,
    color: category.color,
    icon: category.icon,
    isActive: category.isActive,
    imageUrl: category.imageUrl,
    createdBy: category.createdBy,
    createdByName: category.createdByUser?.username || null,
    createdAt: category.createdAt,
    updatedBy: category.updatedBy,
    updatedByName: category.updatedByUser?.username || null,
    updatedAt: category.updatedAt,
  };
}
