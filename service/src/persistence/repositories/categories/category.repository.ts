import { CreateCategoryDTO } from '@/application/categories/create-category/create-category.model';
import { UpdateCategoryDTO } from '@/application/categories/update-category/update-category.model';
import { Category, CategoryToDomain } from '@/domain/categories/category.entity';
import { prisma } from '@/persistence/prisma/config/prisma';
import { ICategoryRepository } from '@/infrastructure/ports';
import { categoryInclude, sortCategory } from './types/include/category.include';

export class CategoryRepository implements ICategoryRepository {
  async create(data: CreateCategoryDTO): Promise<Category> {
    const category = await prisma.category.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
      include: categoryInclude,
    });

    return CategoryToDomain(category);
  }

  async update(id: string, data: UpdateCategoryDTO): Promise<Category> {
    const category = await prisma.category.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: categoryInclude,
    });

    return CategoryToDomain(category);
  }

  async getAll(activeOnly = false): Promise<Category[]> {
    const categories = await prisma.category.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: categoryInclude,
      orderBy: sortCategory,
    });

    return categories.map(CategoryToDomain);
  }

  async getById(id: string): Promise<Category | null> {
    const category = await prisma.category.findUnique({
      where: { id },
      include: categoryInclude,
    });

    return category ? CategoryToDomain(category) : null;
  }

  async getByName(name: string): Promise<Category | null> {
    const category = await prisma.category.findUnique({
      where: { name },
      include: categoryInclude,
    });

    return category ? CategoryToDomain(category) : null;
  }
}
