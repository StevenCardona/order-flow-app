import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

import { adminMenu } from '@/components/menu/admin-sidebar/adminMenu';
import { resolveMenuActive, type MenuItem } from '@/components/menu/types/menu.types';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar';

function hasActiveDescendant(item: MenuItem, pathname: string): boolean {
  if (resolveMenuActive(item, pathname)) {
    return true;
  }
  return item.children?.some((child) => hasActiveDescendant(child, pathname)) ?? false;
}

function NavLeaf({ item }: { item: MenuItem }) {
  const { pathname } = useLocation();
  const Icon = item.icon;
  const active = resolveMenuActive(item, pathname);

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        render={<Link to={item.path ?? '#'} />}
        isActive={active}
        tooltip={item.title ?? item.label}
      >
        {Icon ? <Icon /> : null}
        <span>{item.label}</span>
        {item.component}
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function NavBranch({ item }: { item: MenuItem }) {
  const { pathname } = useLocation();
  const Icon = item.icon;
  const activeBranch = hasActiveDescendant(item, pathname);

  return (
    <Collapsible defaultOpen={activeBranch} className="group/collapsible">
      <SidebarMenuItem>
        <SidebarMenuButton
          render={<CollapsibleTrigger />}
          tooltip={item.title ?? item.label}
          isActive={activeBranch}
        >
          {Icon ? <Icon /> : null}
          <span>{item.label}</span>
          {item.component}
          <ChevronRight className="ml-auto transition-transform group-data-open/collapsible:rotate-90" />
        </SidebarMenuButton>
        <CollapsibleContent>
          <SidebarMenuSub>
            {item.children!.map((child) =>
              child.children?.length ? (
                <SidebarMenuSubItem key={child.key}>
                  <NavBranch item={child} />
                </SidebarMenuSubItem>
              ) : (
                <SidebarMenuSubItem key={child.key}>
                  <SidebarMenuSubButton
                    render={<Link to={child.path ?? '#'} />}
                    isActive={resolveMenuActive(child, pathname)}
                    title={child.title ?? child.label}
                  >
                    {child.icon ? <child.icon /> : null}
                    <span>{child.label}</span>
                    {child.component}
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              ),
            )}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}

function NavMenuItemNode({ item }: { item: MenuItem }) {
  if (item.children?.length) {
    return <NavBranch item={item} />;
  }
  return <NavLeaf item={item} />;
}

export function NavMenuItems() {
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          {adminMenu.map((item) => (
            <NavMenuItemNode key={item.key} item={item} />
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
