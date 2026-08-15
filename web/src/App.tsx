import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/public/login/LoginPage';
import { RouteGuard } from './lib/security/useRouteGuard';
import { AuthLayout } from './lib/security/AuthLayout';
import { PublicLayout } from './lib/security/PublicLayout';
import { AuthPage } from './pages/auth/AuthPage';
import { useAuthStore } from './lib/stores/authStore';
import { VIEW_MODES } from './lib/types';
import RolesPage from './pages/auth/roles/RolesPage';
import UsersPage from './pages/auth/users/UsersPage';
import ShippingMethodsPage from './pages/catalog/shipping-methods/ShippingMethodsPage';
import CategoriesPage from './pages/catalog/categories/CategoriesPage';
import ProductsPage from './pages/catalog/products/ProductsPage';
import OrdersPage from './pages/orders/OrdersPage';
import { PageHeader } from './components/page-header';

function App() {
  const roleName = useAuthStore((state) => state.user?.roleName);
  const isAdmin = roleName === VIEW_MODES.ADMIN_ROLE_VIEW;

  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route element={<RouteGuard mode="public" />}>
          <Route element={<PublicLayout />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>
        </Route>

        {/* Rutas privadas */}
        <Route element={<RouteGuard mode="private" />}>
          <Route element={<AuthLayout />}>
            <Route path="/" element={<AuthPage />} />

            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/clients" element={<PageHeader title="Clientes" />} />

            {isAdmin && (
              <>
                <Route path="catalog">
                  <Route path="products" element={<ProductsPage />} />
                  <Route path="categories" element={<CategoriesPage />} />
                  <Route path="shipping-methods" element={<ShippingMethodsPage />} />
                </Route>

                <Route path="settings">
                  <Route path="users" element={<UsersPage />} />
                  <Route path="roles" element={<RolesPage />} />
                </Route>
              </>
            )}

            <Route path="/products" element={<Navigate to="/catalog/products" replace />} />
            <Route path="/categories" element={<Navigate to="/catalog/categories" replace />} />
            <Route path="/shipping-methods" element={<Navigate to="/catalog/shipping-methods" replace />} />
            <Route path="/users" element={<Navigate to="/settings/users" replace />} />
            <Route path="/roles" element={<Navigate to="/settings/roles" replace />} />
          </Route>
        </Route>

        {/* Ruta por defecto */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
