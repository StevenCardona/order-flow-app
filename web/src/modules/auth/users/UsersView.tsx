import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useQueryState } from 'nuqs';
import UsersTable from './components/tables/UsersTable';
import CreateUserModal from './components/modals/CreateUserModal';
import UpdateUserModal from './components/modals/UpdateUserModal';

export default function UsersView() {
  const [modal, setModal] = useQueryState('modal');
  const [userId, setUserId] = useQueryState('id');

  const handleSelectUserId = (id: string) => {
    setModal('update');
    setUserId(id);
  };

  const handleCreateUser = () => {
    setModal('create');
    setUserId(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-xl font-semibold m-0 p-0">Usuarios</h4>
          <p className="text-sm text-muted-foreground m-0 p-0">Crea los usuarios y asignale los roles</p>
        </div>

        <Button size="sm" onClick={handleCreateUser}>
          <Plus />
          Crear Usuario
        </Button>
      </div>

      <div className="mt-3">
        <UsersTable handleSelectUserId={handleSelectUserId} />
      </div>

      {modal && (
        <CreateUserModal open={modal == 'create'} onOpenChange={(open) => setModal(open ? 'create' : null)} />
      )}

      {modal && userId && (
        <UpdateUserModal
          open={modal == 'update'}
          onOpenChange={(open) => {
            setModal(open ? 'update' : null);
            setUserId(null);
          }}
          id={userId}
        />
      )}
    </div>
  );
}
