import { AppLogo } from '@/components/custom/brand/AppLogo';
import { GeneralNavLinks } from '@/components/menu/top-navbar/GeneralNavLinks';
import { UserMenu } from '@/components/menu/UserMenu';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { VIEW_MODES } from '@/lib/types';
import { cn } from '@/lib/utils';

type TopNavbarProps = {
  roleName?: string;
  className?: string;
};

export function TopNavbar({ roleName, className }: TopNavbarProps) {
  const isAdmin = roleName === VIEW_MODES.ADMIN_ROLE_VIEW;

  return (
    <header
      className={cn(
        'sticky top-0 z-20 flex h-14 shrink-0 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/80',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {isAdmin ? <SidebarTrigger className="md:hidden" /> : null}
        <AppLogo size="sm" />
        <GeneralNavLinks />
      </div>
      <UserMenu />
    </header>
  );
}
