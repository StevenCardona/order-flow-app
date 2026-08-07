import { authenticate, authorize } from '@/infrastructure/auth';
import { UserRoleName } from '@/domain/auth/roles/role.constants';
import { Router } from 'express';
import { clientsController } from './clients.composition';

const router = Router();

const requireAuth = [authenticate, authorize(UserRoleName.ADMIN, UserRoleName.SELLER)];

router.get('/', ...requireAuth, clientsController.getClientsList);
router.get('/paginated', ...requireAuth, clientsController.getClientsPaginated);
router.get('/:id/orders', ...requireAuth, clientsController.getClientOrders);
router.get('/:id', ...requireAuth, clientsController.getClientById);
router.post('/', ...requireAuth, clientsController.createClient);
router.patch('/:id', ...requireAuth, clientsController.updateClient);

export { router as clientsRoutes };
