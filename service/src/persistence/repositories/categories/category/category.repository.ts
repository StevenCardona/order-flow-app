import { CreateCategoryDTO } from '@/application/categories/create-category/create-category.model';
import { UpdateCategoryDTO } from '@/application/categories/update-category/update-category.model';
import { prisma } from '@/persistence/prisma/config/prisma';
import { ICategoryRepository } from '@/persistence/types/interfaces/categories/icategory.repository';
import { categoryInclude, CategoryWithAudit, sortCategory } from './category.include';

export class CategoryRepository implements ICategoryRepository {
  async create(data: CreateCategoryDTO): Promise<CategoryWithAudit> {
    return prisma.category.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
      include: categoryInclude,
    });
  }

  async update(id: string, data: UpdateCategoryDTO): Promise<CategoryWithAudit> {
    return prisma.category.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: categoryInclude,
    });
  }

  async getAll(activeOnly = false): Promise<CategoryWithAudit[]> {
    return prisma.category.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: categoryInclude,
      orderBy: sortCategory,
    });
  }

  async getById(id: string): Promise<CategoryWithAudit | null> {
    return prisma.category.findUnique({
      where: { id },
      include: categoryInclude,
    });
  }

  async getByName(name: string): Promise<CategoryWithAudit | null> {
    return prisma.category.findUnique({
      where: { name },
      include: categoryInclude,
    });
  }
}
