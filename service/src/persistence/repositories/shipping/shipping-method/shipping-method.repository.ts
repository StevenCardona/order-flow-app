import { CreateShippingMethodDTO } from '@/application/shipping-methods/create-shipping-method/create-shipping-method.model';
import { UpdateShippingMethodDTO } from '@/application/shipping-methods/update-shipping-method/update-shipping-method.model';
import { IPaginateRepoParams } from '@/infrastructure/types/paginate-request';
import { prisma } from '@/persistence/prisma/config/prisma';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';
import {
  shippingMethodInclude,
  ShippingMethodWithInclude,
  sortShippingMethod,
} from './shipping-method.include';

export class ShippingMethodRepository implements IShippingMethodRepository {
  async create(data: CreateShippingMethodDTO): Promise<ShippingMethodWithInclude> {
    return prisma.shippingMethod.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
      include: shippingMethodInclude,
    });
  }

  async update(id: string, data: UpdateShippingMethodDTO): Promise<ShippingMethodWithInclude> {
    return prisma.shippingMethod.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: shippingMethodInclude,
    });
  }

  async getById(id: string): Promise<ShippingMethodWithInclude | null> {
    return prisma.shippingMethod.findUnique({
      where: { id },
      include: shippingMethodInclude,
    });
  }

  async getAll(activeOnly = false): Promise<ShippingMethodWithInclude[]> {
    return prisma.shippingMethod.findMany({
      where: activeOnly ? { isActive: true } : undefined,
      include: shippingMethodInclude,
      orderBy: sortShippingMethod,
    });
  }

  async getPaginated(
    params: IPaginateRepoParams<
      Prisma.ShippingMethodWhereInput,
      Prisma.ShippingMethodOrderByWithRelationInput
    >,
  ): Promise<{ data: ShippingMethodWithInclude[]; total: number }> {
    const { skip, take, orderBy, where } = params;

    const [data, total] = await Promise.all([
      prisma.shippingMethod.findMany({
        where,
        include: shippingMethodInclude,
        orderBy,
        skip,
        take,
      }),
      prisma.shippingMethod.count({ where }),
    ]);

    return { data, total };
  }
}
