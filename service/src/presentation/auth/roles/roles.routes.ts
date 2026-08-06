import { authenticate } from '@/infrastructure/middleware/authenticate.middleware';
import { authorize } from '@/infrastructure/middleware/authorize.middleware';
import { UserRoleName } from '@/persistence/types/constants/user-role-name';
import { Router } from 'express';
import { rolesController } from './roles.composition';

const router = Router();

const requireAdmin = [authenticate, authorize(UserRoleName.ADMIN)];

router.get('/', ...requireAdmin, rolesController.getRolesList);
router.get('/:id', ...requireAdmin, rolesController.getRoleById);
router.post('/', ...requireAdmin, rolesController.createRole);
router.patch('/:id', ...requireAdmin, rolesController.updateRole);

export { router as rolesRoutes };
