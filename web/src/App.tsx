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

            <Route path="/orders" element={<>Ordenes</>} />
            <Route path="/clients" element={<>Clientes</>} />

            {isAdmin && (
              <>
                <Route path="/products" element={<>Productos</>} />
                <Route path="/categories" element={<>Categorias</>} />

                <Route path="/shipping-methods" element={<>Métodos de envío</>} />

                <Route path="/users" element={<UsersPage />} />
                <Route path="/roles" element={<RolesPage />} />
              </>
            )}
          </Route>
        </Route>

        {/* Ruta por defecto */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
