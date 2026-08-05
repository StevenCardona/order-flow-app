import { authenticate } from '@/infrastructure/middleware/authenticate.middleware';
import { Router } from 'express';
import { rolesController } from './roles.composition';

const router = Router();

router.get('/', authenticate, rolesController.getRolesList);
router.get('/:id', authenticate, rolesController.getRoleById);
router.post('/', authenticate, rolesController.createRole);
router.patch('/:id', authenticate, rolesController.updateRole);

export { router as rolesRoutes };
