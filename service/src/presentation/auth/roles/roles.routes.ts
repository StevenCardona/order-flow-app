import { authenticate, authorize } from '@/infrastructure/auth';
import { UserRoleName } from '@/domain/auth/roles/role.constants';
import { Router } from 'express';
import { rolesController } from './roles.composition';

const router = Router();

const requireAdmin = [authenticate, authorize(UserRoleName.ADMIN)];

router.get('/', ...requireAdmin, rolesController.getRolesList);
router.get('/:id', ...requireAdmin, rolesController.getRoleById);
router.post('/', ...requireAdmin, rolesController.createRole);
router.patch('/:id', ...requireAdmin, rolesController.updateRole);

export { router as rolesRoutes };
