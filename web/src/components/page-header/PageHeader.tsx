import type { LucideIcon } from 'lucide-react';
import { Plus } from 'lucide-react';
import { Fragment } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { getMenuTrail } from '@/components/menu/types/getMenuTrail';
import { Button } from '@/components/ui/button';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

export type PageHeaderAction = {
  label: string;
  onClick: () => void;
  icon?: LucideIcon;
};

export type PageHeaderProps = {
  title: string;
  subtitle?: string;
  action?: PageHeaderAction;
};

export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  const { pathname } = useLocation();
  const trail = getMenuTrail(pathname);
  const Icon = trail.at(-1)?.icon;
  const ActionIcon = action?.icon ?? Plus;

  return (
    <div className="mb-5 ">
      <Breadcrumb>
        <BreadcrumbList className="text-xs">
          {trail.map((item, index) => {
            const isLast = index === trail.length - 1;
            const label = item.label;

            return (
              <Fragment key={item.key}>
                {index > 0 ? <BreadcrumbSeparator /> : null}
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage>{label}</BreadcrumbPage>
                  ) : item.path ? (
                    <BreadcrumbLink render={<Link to={item.path} />}>{label}</BreadcrumbLink>
                  ) : (
                    <span>{label}</span>
                  )}
                </BreadcrumbItem>
              </Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>

      <div className=" mt-3 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          {Icon ? (
            <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted">
              <Icon className="size-4 text-muted-foreground" />
            </div>
          ) : null}
          <div className="min-w-0">
            <h4 className="m-0 p-0 text-base font-semibold leading-tight">{title}</h4>
            {subtitle ? <p className="m-0 p-0 text-xs text-muted-foreground">{subtitle}</p> : null}
          </div>
        </div>

        {action ? (
          <Button size="sm" onClick={action.onClick}>
            <ActionIcon />
            {action.label}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
