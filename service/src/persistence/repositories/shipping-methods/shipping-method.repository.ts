import type { ShippingMethodsPaginatedCriteria } from '@/application/shipping-methods/get-shipping-methods-paginated/get-shipping-methods-paginated.model';
import { CreateShippingMethodDTO } from '@/application/shipping-methods/create-shipping-method/create-shipping-method.model';
import { UpdateShippingMethodDTO } from '@/application/shipping-methods/update-shipping-method/update-shipping-method.model';
import { ShippingMethod, ShippingMethodToDomain } from '@/domain/shipping-methods/shipping-method.entity';
import type { PaginationQuery } from '@/infrastructure/pagination';
import { prisma } from '@/persistence/prisma/config/prisma';
import { IShippingMethodRepository } from '@/infrastructure/ports';
import { toShippingMethodOrderBy, toShippingMethodWhere } from './shipping-method-paginated.mapper';
import { shippingMethodInclude, sortShippingMethod } from './types/include/shipping-method.include';

export class ShippingMethodRepository implements IShippingMethodRepository {
  async create(data: CreateShippingMethodDTO): Promise<ShippingMethod> {
    const method = await prisma.shippingMethod.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
      include: shippingMethodInclude,
    });

    return ShippingMethodToDomain(method);
  }

  async update(id: string, data: UpdateShippingMethodDTO): Promise<ShippingMethod> {
    const method = await prisma.shippingMethod.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: shippingMethodInclude,
    });

    return ShippingMethodToDomain(method);
  }

  async getById(id: string): Promise<ShippingMethod | null> {
    const method = await prisma.shippingMethod.findUnique({
      where: { id },
      include: shippingMethodInclude,
    });

    return method ? ShippingMethodToDomain(method) : null;
  }

  async getAll(activeOnly = false): Promise<ShippingMethod[]> {
    const methods = await prisma.shippingMethod.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: shippingMethodInclude,
      orderBy: sortShippingMethod,
    });

    return methods.map(ShippingMethodToDomain);
  }

  async getPaginated(
    query: PaginationQuery<ShippingMethodsPaginatedCriteria>,
  ): Promise<{ data: ShippingMethod[]; total: number }> {
    const where = toShippingMethodWhere(query.criteria);
    const orderBy = toShippingMethodOrderBy(query.sort);

    const [rows, total] = await Promise.all([
      prisma.shippingMethod.findMany({
        where,
        include: shippingMethodInclude,
        orderBy,
        skip: query.offset,
        take: query.limit,
      }),
      prisma.shippingMethod.count({ where }),
    ]);

    return { data: rows.map(ShippingMethodToDomain), total };
  }
}
