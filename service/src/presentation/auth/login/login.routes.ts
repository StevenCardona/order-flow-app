import { Router } from 'express';
import { usersController } from '../users/users.composition';

const router = Router();

router.post('/', usersController.login);

export { router as loginRoutes };
