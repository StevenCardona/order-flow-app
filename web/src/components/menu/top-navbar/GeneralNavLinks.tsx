import { NavLink, useLocation } from 'react-router-dom';

import { generalMenu } from '@/components/menu/top-navbar/generalMenu';
import { resolveMenuActive } from '@/components/menu/types/menu.types';
import { cn } from '@/lib/utils';

export function GeneralNavLinks() {
  const { pathname } = useLocation();

  return (
    <nav className="flex items-center gap-1" aria-label="Navegación principal">
      {generalMenu.map((item) => {
        const active = resolveMenuActive(item, pathname);
        const Icon = item.icon;

        return (
          <NavLink
            key={item.key}
            to={item.path ?? '#'}
            title={item.title ?? item.label}
            className={cn(
              'inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
              active
                ? 'bg-accent text-accent-foreground'
                : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
            )}
          >
            {Icon ? <Icon className="size-4 shrink-0" /> : null}
            <span>{item.label}</span>
            {item.component}
          </NavLink>
        );
      })}
    </nav>
  );
}
