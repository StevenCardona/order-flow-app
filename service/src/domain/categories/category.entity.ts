import type { AuditUserRef } from '@/domain/shared/audit-user.ref';
import type { CategoryWithAudit } from '@/persistence/repositories/categories/types/include/category.include';

export interface Category {
  id: string;
  name: string;
  description: string | null;
  color: string | null;
  icon: string | null;
  isActive: boolean;
  imageUrl: string | null;
  createdBy: string;
  createdAt: Date;
  updatedBy: string | null;
  updatedAt: Date | null;
  createdByUser?: AuditUserRef | null;
  updatedByUser?: AuditUserRef | null;
}

export function CategoryToDomain(category: CategoryWithAudit): Category {
  return {
    id: category.id,
    name: category.name,
    description: category.description,
    color: category.color,
    icon: category.icon,
    isActive: category.isActive,
    imageUrl: category.imageUrl,
    createdBy: category.createdBy,
    createdAt: category.createdAt,
    updatedBy: category.updatedBy,
    updatedAt: category.updatedAt,
    createdByUser: category.createdByUser ?? null,
    updatedByUser: category.updatedByUser ?? null,
  };
}
