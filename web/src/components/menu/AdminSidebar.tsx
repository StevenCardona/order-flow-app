import { NavMenuItems } from '@/components/menu/admin-sidebar/NavMenuItems';
import { SidebarVersionFooter } from '@/components/menu/admin-sidebar/SidebarVersionFooter';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

export function AdminSidebar({ className }: { className?: string }) {
  const { setOpen, isMobile } = useSidebar();

  return (
    <Sidebar
      collapsible="icon"
      className={cn(className)}
      onMouseEnter={() => {
        if (!isMobile) {
          setOpen(true);
        }
      }}
      onMouseLeave={() => {
        if (!isMobile) {
          setOpen(false);
        }
      }}
    >
      <SidebarHeader className="h-14 justify-center border-b border-sidebar-border px-3">
        <span className="truncate text-sm font-semibold text-sidebar-foreground group-data-[collapsible=icon]:opacity-0">
          Administración
        </span>
      </SidebarHeader>
      <SidebarContent>
        <NavMenuItems />
      </SidebarContent>
      <SidebarFooter>
        <SidebarVersionFooter />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
