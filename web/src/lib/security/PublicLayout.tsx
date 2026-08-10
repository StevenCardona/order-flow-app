import { Outlet } from 'react-router-dom';

export const PublicLayout = () => (
  <main className="min-h-screen flex items-center justify-center bg-gray-50">
    <Outlet />
  </main>
);
