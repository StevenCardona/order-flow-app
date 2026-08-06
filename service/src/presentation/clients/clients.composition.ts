import { CreateClientUseCase } from '@/application/clients/create-client/create-client.usecase';
import { GetClientByIdUseCase } from '@/application/clients/get-client-by-id/get-client-by-id.usecase';
import { GetClientListUseCase } from '@/application/clients/get-client-list/get-client-list.usecase';
import { GetClientOrdersUseCase } from '@/application/clients/get-client-orders/get-client-orders.usecase';
import { GetClientsPaginatedUseCase } from '@/application/clients/get-clients-paginated/get-clients-paginated.usecase';
import { UpdateClientUseCase } from '@/application/clients/update-client/update-client.usecase';
import { ClientRepository } from '@/persistence/repositories/clients/client/client.repository';
import { ClientsController } from './clients.controller';

const clientRepository = new ClientRepository();

const getClientListUseCase = new GetClientListUseCase(clientRepository);
const getClientsPaginatedUseCase = new GetClientsPaginatedUseCase(clientRepository);
const getClientByIdUseCase = new GetClientByIdUseCase(clientRepository);
const getClientOrdersUseCase = new GetClientOrdersUseCase(clientRepository);
const createClientUseCase = new CreateClientUseCase(clientRepository);
const updateClientUseCase = new UpdateClientUseCase(clientRepository);

export const clientsController = new ClientsController(
  getClientListUseCase,
  getClientsPaginatedUseCase,
  getClientByIdUseCase,
  getClientOrdersUseCase,
  createClientUseCase,
  updateClientUseCase,
);
