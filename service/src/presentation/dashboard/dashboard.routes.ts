import { authenticate, authorize } from '@/infrastructure/auth';
import { UserRoleName } from '@/domain/auth/roles/role.constants';
import { Router } from 'express';
import { dashboardController } from './dashboard.composition';

const router = Router();

const requireAuth = [authenticate, authorize(UserRoleName.ADMIN, UserRoleName.SELLER)];

router.get('/kpis', ...requireAuth, dashboardController.getKpis);
router.get('/sales-over-time', ...requireAuth, dashboardController.getSalesOverTime);
router.get('/status-distribution', ...requireAuth, dashboardController.getStatusDistribution);
router.get('/top-products', ...requireAuth, dashboardController.getTopProducts);
router.get('/sales-by-category', ...requireAuth, dashboardController.getSalesByCategory);
router.get('/sales-by-city', ...requireAuth, dashboardController.getSalesByCity);

export { router as dashboardRoutes };
