import { authenticate } from '@/infrastructure/middleware/authenticate.middleware';
import { authorize } from '@/infrastructure/middleware/authorize.middleware';
import { UserRoleName } from '@/persistence/types/constants/user-role-name';
import { Router } from 'express';
import { usersController } from './users.composition';

const router = Router();

const requireAdmin = [authenticate, authorize(UserRoleName.ADMIN)];

router.get('/', ...requireAdmin, usersController.getUsersList);
router.get('/paginated', ...requireAdmin, usersController.getUsersPaginated);
router.get('/:id', ...requireAdmin, usersController.getUserById);
router.post('/', ...requireAdmin, usersController.createUser);
router.patch('/:id', ...requireAdmin, usersController.updateUser);

export { router as usersRoutes };
