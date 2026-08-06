import { authenticate } from '@/infrastructure/middleware/authenticate.middleware';
import { authorize } from '@/infrastructure/middleware/authorize.middleware';
import { UserRoleName } from '@/persistence/types/constants/user-role-name';
import { Router } from 'express';
import { categoriesController } from './categories.composition';

const router = Router();

const requireAuth = [authenticate, authorize(UserRoleName.ADMIN, UserRoleName.SELLER)];
const requireAdmin = [authenticate, authorize(UserRoleName.ADMIN)];

router.get('/', ...requireAuth, categoriesController.getCategoriesList);
router.get('/:id', ...requireAuth, categoriesController.getCategoryById);
router.post('/', ...requireAdmin, categoriesController.createCategory);
router.patch('/:id', ...requireAdmin, categoriesController.updateCategory);

export { router as categoriesRoutes };
