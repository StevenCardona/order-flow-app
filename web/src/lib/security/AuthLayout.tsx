import { Outlet } from 'react-router-dom';

import { AdminSidebar } from '@/components/menu/AdminSidebar';
import { TopNavbar } from '@/components/menu/TopNavbar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { useAuthStore } from '@/lib/stores/authStore';
import { VIEW_MODES } from '@/lib/types';
import { DetailPanelProvider } from '@/components/custom/panels/DetailPanelProvider';

export const AuthLayout = () => {
  const roleName = useAuthStore((state) => state.user?.roleName);
  const isAdmin = roleName === VIEW_MODES.ADMIN_ROLE_VIEW;

  return (
    <DetailPanelProvider>
      {isAdmin ? (
        <SidebarProvider defaultOpen={false}>
          <AdminSidebar />
          <SidebarInset>
            <TopNavbar roleName={roleName} />
            <div className="flex flex-1 flex-col p-4">
              <Outlet />
            </div>
          </SidebarInset>
        </SidebarProvider>
      ) : (
        <div className="flex min-h-svh flex-col bg-background">
          <TopNavbar roleName={roleName} />
          <main className="flex flex-1 flex-col p-4">
            <Outlet />
          </main>
        </div>
      )}
    </DetailPanelProvider>
  );
};
