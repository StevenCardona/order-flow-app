import { authenticate } from '@/infrastructure/middleware/authenticate.middleware';
import { authorize } from '@/infrastructure/middleware/authorize.middleware';
import { UserRoleName } from '@/persistence/types/constants/user-role-name';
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
