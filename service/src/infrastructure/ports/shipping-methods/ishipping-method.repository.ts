import { CreateShippingMethodDTO } from '@/application/shipping-methods/create-shipping-method/create-shipping-method.model';
import { UpdateShippingMethodDTO } from '@/application/shipping-methods/update-shipping-method/update-shipping-method.model';
import type { ShippingMethodsPaginatedCriteria } from '@/application/shipping-methods/get-shipping-methods-paginated/get-shipping-methods-paginated.model';
import type { ShippingMethod } from '@/domain/shipping-methods/shipping-method.entity';
import type { PaginationQuery } from '@/infrastructure/pagination';

export interface IShippingMethodRepository {
  create(data: CreateShippingMethodDTO): Promise<ShippingMethod>;
  update(id: string, data: UpdateShippingMethodDTO): Promise<ShippingMethod>;

  getById(id: string): Promise<ShippingMethod | null>;
  getAll(activeOnly?: boolean): Promise<ShippingMethod[]>;
  getPaginated(
    query: PaginationQuery<ShippingMethodsPaginatedCriteria>,
  ): Promise<{ data: ShippingMethod[]; total: number }>;
}
