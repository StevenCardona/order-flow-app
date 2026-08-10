import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/public/login/LoginPage';
import { RouteGuard } from './lib/security/useRouteGuard';
import { AuthLayout } from './lib/security/AuthLayout';
import { PublicLayout } from './lib/security/PublicLayout';
import { AuthPage } from './pages/auth/AuthPage';
function App() {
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
          </Route>
        </Route>

        {/* Ruta por defecto */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
