import { PageHeader } from '@/components/page-header';
import { useQueryState } from 'nuqs';
import CreateShippingMethodModal from './components/modals/CreateShippingMethodModal';
import UpdateShippingMethodModal from './components/modals/UpdateShippingMethodModal';
import ShippingMethodsTable from './components/tables/ShippingMethodsTable';

export default function ShippingMethodsView() {
  const [modal, setModal] = useQueryState('modal');
  const [methodId, setMethodId] = useQueryState('id');

  const handleSelectShippingMethodId = (id: string) => {
    setModal('update');
    setMethodId(id);
  };

  const handleCreateShippingMethod = () => {
    setModal('create');
    setMethodId(null);
  };

  return (
    <div>
      <PageHeader
        title="Métodos de envío"
        subtitle="Configura compañías, tiempos y precios de envío"
        action={{ label: 'Crear método', onClick: handleCreateShippingMethod }}
      />

      <div className="mt-3">
        <ShippingMethodsTable handleSelectShippingMethodId={handleSelectShippingMethodId} />
      </div>

      {modal && (
        <CreateShippingMethodModal
          open={modal == 'create'}
          onOpenChange={(open) => setModal(open ? 'create' : null)}
        />
      )}

      {modal && methodId && (
        <UpdateShippingMethodModal
          open={modal == 'update'}
          onOpenChange={(open) => {
            setModal(open ? 'update' : null);
            setMethodId(null);
          }}
          id={methodId}
        />
      )}
    </div>
  );
}
