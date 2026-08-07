import { authenticate, authorize } from '@/infrastructure/auth';
import { UserRoleName } from '@/domain/auth/roles/role.constants';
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
