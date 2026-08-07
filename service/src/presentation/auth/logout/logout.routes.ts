import { Router } from 'express';
import { authenticate } from '@/infrastructure/auth';
import { usersController } from '../users/users.composition';

const router = Router();

router.post('/', authenticate, usersController.logout);

export { router as logoutRoutes };
