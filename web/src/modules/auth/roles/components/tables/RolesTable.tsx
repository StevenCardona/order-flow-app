import { ActiveStatusBadge } from '@/components/custom/presentation/active-badge';
import RenderGenericTable from '@/components/tables/RenderGenericTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TableCell, TableHead, TableRow } from '@/components/ui/table';
import { MonitorCog, PencilSparkles } from 'lucide-react';
import { useRoles } from '../../hooks/useRoles';

interface RolesTableProps {
  allRoles: string | null;
  handleSelectRoleId: (id: string) => void;
}

export default function RolesTable({ allRoles, handleSelectRoleId }: RolesTableProps) {
  const { data: rolesList = [], isLoading, isError, isSuccess, error } = useRoles(allRoles !== 'true');

  const columns = [
    <TableHead key="rol">Rol</TableHead>,
    <TableHead key="system-role">Del Sistema</TableHead>,
    <TableHead key="status">Estado</TableHead>,
    <TableHead key="acctions">Acciones</TableHead>,
  ];

  return (
    <RenderGenericTable
      columns={columns}
      error={error}
      data={rolesList}
      emptyMessage="Crea tu primer rol"
      isLoading={isLoading}
      isError={isError}
      isSuccess={isSuccess}
    >
      {rolesList.map((role) => (
        <TableRow key={role.id}>
          <TableCell>
            <div className="grid min-w-0 leading-tight">
              <span className="truncate font-medium">{role.name}</span>
              <span className="truncate text-xs text-muted-foreground">{role.description}</span>
            </div>
          </TableCell>

          <TableCell>
            {role.isSystemRole && (
              <Badge variant="outline" className="">
                <MonitorCog />
                Rol del Sistema
              </Badge>
            )}
          </TableCell>

          <TableCell>
            <ActiveStatusBadge isActive={role.isActive} activeLabel={'Activo'} inactiveLabel={'Inactivo'} />
          </TableCell>

          <TableCell>
            {!role.isSystemRole && (
              <Button
                title="Editar Rol"
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={() => handleSelectRoleId(role.id)}
              >
                <PencilSparkles />
              </Button>
            )}
          </TableCell>
        </TableRow>
      ))}
    </RenderGenericTable>
  );
}
