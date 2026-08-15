import cors, { CorsOptions } from 'cors';
import express from 'express';
import helmet from 'helmet';
import { CORS_ORIGIN } from './infrastructure/config';
import { apiRateLimiter, errorHandler, loginRateLimiter } from './infrastructure/http';
import { loginRoutes } from './presentation/auth/login/login.routes';
import { logoutRoutes } from './presentation/auth/logout/logout.routes';
import { rolesRoutes } from './presentation/auth/roles/roles.routes';
import { usersRoutes } from './presentation/auth/users/users.routes';
import { categoriesRoutes } from './presentation/categories/categories.routes';
import { clientsRoutes } from './presentation/clients/clients.routes';
import { dashboardRoutes } from './presentation/dashboard/dashboard.routes';
import { ordersRoutes } from './presentation/orders/orders.routes';
import { productsRoutes } from './presentation/products/products.routes';
import { shippingMethodsRoutes } from './presentation/shipping-methods/shipping-methods.routes';

const app = express();

const corsOptions: CorsOptions = {
  origin: CORS_ORIGIN,
  credentials: true,
};

app.use(helmet());
app.use(cors(corsOptions));
app.use('/api/', apiRateLimiter);

app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));

app.use('/api/v1/auth/login', loginRateLimiter, loginRoutes);
app.use('/api/v1/auth/logout', logoutRoutes);

app.use('/api/v1/auth/users', usersRoutes);
app.use('/api/v1/auth/roles', rolesRoutes);

app.use('/api/v1/categories', categoriesRoutes);
app.use('/api/v1/products', productsRoutes);
app.use('/api/v1/clients', clientsRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);
app.use('/api/v1/orders', ordersRoutes);
app.use('/api/v1/shipping-methods', shippingMethodsRoutes);

app.get('/health', (_req, res) => {
  res.status(200).json({ success: true, message: 'service is up' });
});

app.use(errorHandler);

export default app;
