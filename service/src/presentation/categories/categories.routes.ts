import { authenticate, authorize } from '@/infrastructure/auth';
import { UserRoleName } from '@/domain/auth/roles/role.constants';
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
