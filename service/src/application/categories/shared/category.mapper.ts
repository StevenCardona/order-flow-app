import { CategoryWithAudit } from '@/persistence/repositories/categories/category/category.include';
import { CategoryResponseDTO } from './category.response';

/**
 * Maps a category persistence entity (with audit users) to the API response DTO.
 * @param category - Category row including createdBy/updatedBy user relations.
 * @returns Category response with audit usernames resolved.
 */
export function toCategoryResponse(category: CategoryWithAudit): CategoryResponseDTO {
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
