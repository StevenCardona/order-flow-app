import { CreateShippingMethodDTO } from '@/application/shipping-methods/create-shipping-method/create-shipping-method.model';
import { UpdateShippingMethodDTO } from '@/application/shipping-methods/update-shipping-method/update-shipping-method.model';
import { PaginationRepoParams } from '@/infrastructure/types/pagination';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { ShippingMethodWithInclude } from '@/persistence/repositories/shipping/shipping-method/shipping-method.include';

export interface IShippingMethodRepository {
  create(data: CreateShippingMethodDTO): Promise<ShippingMethodWithInclude>;
  update(id: string, data: UpdateShippingMethodDTO): Promise<ShippingMethodWithInclude>;

  getById(id: string): Promise<ShippingMethodWithInclude | null>;
  getAll(activeOnly?: boolean): Promise<ShippingMethodWithInclude[]>;
  getPaginated(
    params: PaginationRepoParams<
      Prisma.ShippingMethodWhereInput,
      Prisma.ShippingMethodOrderByWithRelationInput
    >,
  ): Promise<{ data: ShippingMethodWithInclude[]; total: number }>;
}
