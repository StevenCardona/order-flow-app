import { authenticate } from '@/infrastructure/middleware/authenticate.middleware';
import { authorize } from '@/infrastructure/middleware/authorize.middleware';
import { UserRoleName } from '@/persistence/types/constants/user-role-name';
import { Router } from 'express';
import { productsController } from './products.composition';

const router = Router();

const requireAuth = [authenticate, authorize(UserRoleName.ADMIN, UserRoleName.SELLER)];
const requireAdmin = [authenticate, authorize(UserRoleName.ADMIN)];

router.get('/', ...requireAuth, productsController.getProductsList);
router.get('/paginated', ...requireAuth, productsController.getProductsPaginated);
router.get('/popular', ...requireAuth, productsController.getPopularProducts);
router.get('/:id', ...requireAuth, productsController.getProductById);
router.post('/', ...requireAdmin, productsController.createProduct);
router.patch('/:id', ...requireAdmin, productsController.updateProduct);

export { router as productsRoutes };
