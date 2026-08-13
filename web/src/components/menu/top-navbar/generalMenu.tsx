import { ClipboardList, Home, Users } from 'lucide-react';

import type { MenuItem } from '@/components/menu/types/menu.types';

export const generalMenu: MenuItem[] = [
  {
    key: 'home',
    label: 'Inicio',
    title: 'Inicio',
    icon: Home,
    path: '/',
  },
  {
    key: 'orders',
    label: 'Pedidos',
    title: 'Pedidos',
    icon: ClipboardList,
    path: '/orders',
  },
  {
    key: 'clients',
    label: 'Clientes',
    title: 'Clientes',
    icon: Users,
    path: '/clients',
  },
];
