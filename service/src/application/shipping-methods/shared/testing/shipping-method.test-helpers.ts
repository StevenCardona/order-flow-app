import { ShippingMethodWithInclude } from '@/persistence/repositories/shipping/shipping-method/shipping-method.include';
import { IShippingMethodRepository } from '@/persistence/types/interfaces/shipping/ishipping-method.repository';

type ShippingMethodFixture = Partial<ShippingMethodWithInclude> &
  Pick<ShippingMethodWithInclude, 'id' | 'name'>;

function makeDecimal(value: string): ShippingMethodWithInclude['price'] {
  return { toString: () => value } as ShippingMethodWithInclude['price'];
}

export function makeShippingMethodWithInclude(
  overrides: ShippingMethodFixture,
): ShippingMethodWithInclude {
  return {
    id: overrides.id,
    name: overrides.name,
    description: overrides.description ?? null,
    estimatedTime: overrides.estimatedTime ?? null,
    price: overrides.price ?? makeDecimal('0.00'),
    shippingCompany: overrides.shippingCompany ?? null,
    notes: overrides.notes ?? null,
    isActive: overrides.isActive ?? true,
    createdBy: overrides.createdBy ?? 'user-1',
    createdAt: overrides.createdAt ?? new Date('2026-01-01T00:00:00.000Z'),
    updatedBy: overrides.updatedBy ?? null,
    updatedAt: overrides.updatedAt ?? null,
    createdByUser: overrides.createdByUser ?? { username: 'user-1' },
    updatedByUser: overrides.updatedByUser ?? null,
  };
}

export function createShippingMethodRepositoryMock(
  overrides: Partial<jest.Mocked<IShippingMethodRepository>> = {},
): jest.Mocked<IShippingMethodRepository> {
  return {
    create: jest.fn(),
    update: jest.fn(),
    getById: jest.fn(),
    getAll: jest.fn(),
    getPaginated: jest.fn(),
    ...overrides,
  };
}
