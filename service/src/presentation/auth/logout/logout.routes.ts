import { Router } from 'express';
import { authenticate } from '@/infrastructure/middleware/authenticate.middleware';
import { usersController } from '../users/users.composition';

const router = Router();

router.post('/', authenticate, usersController.logout);

export { router as logoutRoutes };
