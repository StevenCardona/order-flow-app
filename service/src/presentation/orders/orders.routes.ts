import { authenticate } from '@/infrastructure/middleware/authenticate.middleware';
import { authorize } from '@/infrastructure/middleware/authorize.middleware';
import { UserRoleName } from '@/persistence/types/constants/user-role-name';
import { Router } from 'express';
import { ordersController } from './orders.composition';

const router = Router();

const requireAuth = [authenticate, authorize(UserRoleName.ADMIN, UserRoleName.SELLER)];

router.get('/', ...requireAuth, ordersController.getOrdersList);
router.get('/paginated', ...requireAuth, ordersController.getOrdersPaginated);
router.get('/:id', ...requireAuth, ordersController.getOrderById);
router.post('/', ...requireAuth, ordersController.createOrder);
router.patch('/:id/cancel', ...requireAuth, ordersController.cancelOrder);
router.patch('/:id', ...requireAuth, ordersController.updateOrder);

export { router as ordersRoutes };
