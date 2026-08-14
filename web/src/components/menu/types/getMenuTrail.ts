import { adminMenu } from '@/components/menu/admin-sidebar/adminMenu';
import { generalMenu } from '@/components/menu/top-navbar/generalMenu';
import { resolveMenuActive, type MenuItem } from '@/components/menu/types/menu.types';

const HOME_ITEM = generalMenu.find((item) => item.path === '/') ?? generalMenu[0];

function findTrail(items: MenuItem[], pathname: string): MenuItem[] | null {
  for (const item of items) {
    if (item.children?.length) {
      const childTrail = findTrail(item.children, pathname);
      if (childTrail) {
        return [item, ...childTrail];
      }
    }

    if (item.path && resolveMenuActive(item, pathname)) {
      return [item];
    }
  }

  return null;
}

export function getMenuTrail(pathname: string): MenuItem[] {
  if (pathname === '/' || !HOME_ITEM) {
    return HOME_ITEM ? [HOME_ITEM] : [];
  }

  const trail = findTrail([...generalMenu, ...adminMenu], pathname) ?? [];
  if (trail[0]?.path === '/') {
    return trail;
  }

  return [HOME_ITEM, ...trail];
}
