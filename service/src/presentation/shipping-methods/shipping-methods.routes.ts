import { authenticate, authorize } from '@/infrastructure/auth';
import { UserRoleName } from '@/domain/auth/roles/role.constants';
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
