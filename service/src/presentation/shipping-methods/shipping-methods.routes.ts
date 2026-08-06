import { authenticate } from '@/infrastructure/middleware/authenticate.middleware';
import { authorize } from '@/infrastructure/middleware/authorize.middleware';
import { UserRoleName } from '@/persistence/types/constants/user-role-name';
import { Router } from 'express';
import { shippingMethodsController } from './shipping-methods.composition';

const router = Router();

const requireAuth = [authenticate, authorize(UserRoleName.ADMIN, UserRoleName.SELLER)];
const requireAdmin = [authenticate, authorize(UserRoleName.ADMIN)];

router.get('/', ...requireAuth, shippingMethodsController.getShippingMethodsList);
router.get('/paginated', ...requireAuth, shippingMethodsController.getShippingMethodsPaginated);
router.get('/:id', ...requireAuth, shippingMethodsController.getShippingMethodById);
router.post('/', ...requireAdmin, shippingMethodsController.createShippingMethod);
router.patch('/:id', ...requireAdmin, shippingMethodsController.updateShippingMethod);

export { router as shippingMethodsRoutes };
