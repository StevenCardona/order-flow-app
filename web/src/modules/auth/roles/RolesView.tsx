import { PageHeader } from '@/components/page-header';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useQueryState } from 'nuqs';
import RolesTable from './components/tables/RolesTable';
import CreateRoleModal from './components/modals/CreateRoleModal';
import UpdateRoleModal from './components/modals/UpdateRoleModal';

export default function RolesView() {
  const [allRoles, setAllRoles] = useQueryState('allRoles');

  const [modal, setModal] = useQueryState('modal');
  const [roleId, setRoleId] = useQueryState('id');

  const handleSelectRoleId = (id: string) => {
    setModal('update');
    setRoleId(id);
  };

  const handleCreateRol = () => {
    setModal('create');
    setRoleId(null);
  };

  return (
    <div>
      <PageHeader
        title="Roles"
        subtitle="Define los roles y permisos de tu aplicativo"
        action={{ label: 'Crear Rol', onClick: handleCreateRol }}
      />

      <div className="mt-3">
        <div className="flex items-center space-x-2 mb-3">
          <Switch
            id="active-roles"
            checked={allRoles === 'true'}
            onCheckedChange={(checked) => setAllRoles(checked ? 'true' : null)}
          />
          <Label htmlFor="active-roles">Todos los roles</Label>
        </div>

        <div>
          <RolesTable allRoles={allRoles} key={'roles-list-all'} handleSelectRoleId={handleSelectRoleId} />
        </div>
      </div>

      {modal && (
        <CreateRoleModal open={modal == 'create'} onOpenChange={(open) => setModal(open ? 'create' : null)} />
      )}

      {modal && roleId && (
        <UpdateRoleModal
          open={modal == 'update'}
          onOpenChange={(open) => {
            setModal(open ? 'update' : null);
            setRoleId(null);
          }}
          id={roleId}
        />
      )}
    </div>
  );
}
