// src/layouts/AuthLayout.tsx
import { Outlet } from 'react-router-dom';

export const AuthLayout = () => (
  <main className="min-h-screen flex items-center justify-center bg-gray-50">
    <Outlet />
  </main>
);
