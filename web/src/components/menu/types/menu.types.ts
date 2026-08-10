import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export type MenuItem = {
  key: string;
  label: string;
  title?: string;
  icon?: LucideIcon;
  path?: string;
  component?: ReactNode;
  isActive?: boolean | ((pathname: string) => boolean);
  children?: MenuItem[];
};

export function resolveMenuActive(item: MenuItem, pathname: string): boolean {
  if (typeof item.isActive === 'function') {
    return item.isActive(pathname);
  }
  if (typeof item.isActive === 'boolean') {
    return item.isActive;
  }
  if (!item.path || item.path === '#') {
    return false;
  }
  if (item.path === '/') {
    return pathname === '/';
  }
  return pathname === item.path || pathname.startsWith(`${item.path}/`);
}
