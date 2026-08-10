// src/guards/RouteGuard.tsx
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

export type GuardMode = 'private' | 'public';

interface RouteGuardProps {
  mode: GuardMode;
  redirectTo?: string;
}

export const RouteGuard = ({ mode, redirectTo }: RouteGuardProps) => {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  if (mode === 'private' && !isAuthenticated) {
    return <Navigate to={redirectTo ?? '/login'} state={{ from: location }} replace />;
  }

  if (mode === 'public' && isAuthenticated) {
    return <Navigate to={redirectTo ?? '/'} replace />;
  }

  return <Outlet />;
};
