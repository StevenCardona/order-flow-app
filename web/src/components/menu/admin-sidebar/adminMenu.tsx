import {
  ClipboardList,
  FolderTree,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingBag,
  Truck,
  Users,
  UserCog,
} from 'lucide-react';

import type { MenuItem } from '@/components/menu/types/menu.types';

export const adminMenu: MenuItem[] = [
  {
    key: 'catalog',
    label: 'Catálogo',
    title: 'Catálogo',
    icon: Package,
    children: [
      {
        key: 'products',
        label: 'Productos',
        title: 'Productos',
        icon: ShoppingBag,
        path: '/catalog/products',
      },
      {
        key: 'categories',
        label: 'Categorías',
        title: 'Categorías',
        icon: FolderTree,
        path: '/catalog/categories',
      },
      {
        key: 'shipping-methods',
        label: 'Envíos',
        title: 'Métodos de envío',
        icon: Truck,
        path: '/catalog/shipping-methods',
      },
    ],
  },
  {
    key: 'settings',
    label: 'Configuración',
    title: 'Configuración',
    icon: Settings,
    children: [
      {
        key: 'users',
        label: 'Usuarios',
        title: 'Usuarios',
        icon: UserCog,
        path: '/settings/users',
      },
      {
        key: 'roles',
        label: 'Roles',
        title: 'Roles',
        icon: Users,
        path: '/settings/roles',
      },
    ],
  },
];
