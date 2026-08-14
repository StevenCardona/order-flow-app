import { PageHeader } from '@/components/page-header';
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
      <PageHeader
        title="Usuarios"
        subtitle="Crea los usuarios y asignale los roles"
        action={{ label: 'Crear Usuario', onClick: handleCreateUser }}
      />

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
