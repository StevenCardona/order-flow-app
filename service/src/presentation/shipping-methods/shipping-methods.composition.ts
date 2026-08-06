import { CreateShippingMethodUseCase } from '@/application/shipping-methods/create-shipping-method/create-shipping-method.usecase';
import { GetShippingMethodByIdUseCase } from '@/application/shipping-methods/get-shipping-method-by-id/get-shipping-method-by-id.usecase';
import { GetShippingMethodListUseCase } from '@/application/shipping-methods/get-shipping-method-list/get-shipping-method-list.usecase';
import { GetShippingMethodsPaginatedUseCase } from '@/application/shipping-methods/get-shipping-methods-paginated/get-shipping-methods-paginated.usecase';
import { UpdateShippingMethodUseCase } from '@/application/shipping-methods/update-shipping-method/update-shipping-method.usecase';
import { ShippingMethodRepository } from '@/persistence/repositories/shipping/shipping-method/shipping-method.repository';
import { ShippingMethodsController } from './shipping-methods.controller';

const shippingMethodRepository = new ShippingMethodRepository();

const getShippingMethodListUseCase = new GetShippingMethodListUseCase(shippingMethodRepository);
const getShippingMethodsPaginatedUseCase = new GetShippingMethodsPaginatedUseCase(
  shippingMethodRepository,
);
const getShippingMethodByIdUseCase = new GetShippingMethodByIdUseCase(shippingMethodRepository);
const createShippingMethodUseCase = new CreateShippingMethodUseCase(shippingMethodRepository);
const updateShippingMethodUseCase = new UpdateShippingMethodUseCase(shippingMethodRepository);

export const shippingMethodsController = new ShippingMethodsController(
  getShippingMethodListUseCase,
  getShippingMethodsPaginatedUseCase,
  getShippingMethodByIdUseCase,
  createShippingMethodUseCase,
  updateShippingMethodUseCase,
);
