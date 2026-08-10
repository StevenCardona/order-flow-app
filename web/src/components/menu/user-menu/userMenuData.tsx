import { Settings, User } from 'lucide-react';

import type { MenuItem } from '@/components/menu/types/menu.types';

export const userMenu: MenuItem[] = [
  {
    key: 'profile',
    label: 'Perfil',
    title: 'Perfil',
    icon: User,
    path: '/profile',
  },
  {
    key: 'preferences',
    label: 'Preferencias',
    title: 'Preferencias',
    icon: Settings,
    path: '/preferences',
  },
];
