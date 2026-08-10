import { useNavigate } from 'react-router-dom';

import { userMenu } from '@/components/menu/user-menu/userMenuData';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';

export function UserMenuItems() {
  const navigate = useNavigate();

  return (
    <>
      {userMenu.map((item) => {
        const Icon = item.icon;

        return (
          <DropdownMenuItem
            key={item.key}
            onClick={() => {
              if (item.path) {
                navigate(item.path);
              }
            }}
          >
            {Icon ? <Icon /> : null}
            <span>{item.label}</span>
            {item.component}
          </DropdownMenuItem>
        );
      })}
    </>
  );
}
