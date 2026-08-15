import { PageHeader } from '@/components/page-header';
import { useQueryState } from 'nuqs';
import CreateClientModal from './components/modals/CreateClientModal';
import UpdateClientModal from './components/modals/UpdateClientModal';
import ClientOrdersPanel from './components/panels/ClientOrdersPanel';
import ClientsTable from './components/tables/ClientsTable';

export default function ClientsView() {
  const [modal, setModal] = useQueryState('modal');
  const [clientId, setClientId] = useQueryState('id');
  const [orderId, setOrderId] = useQueryState('orderId');

  const handleSelectClientId = (id: string) => {
    void setModal('update');
    void setClientId(id);
    void setOrderId(null);
  };

  const handleViewClientOrders = (id: string) => {
    void setModal('orders');
    void setClientId(id);
    void setOrderId(null);
  };

  const handleCreateClient = () => {
    void setModal('create');
    void setClientId(null);
    void setOrderId(null);
  };

  const handleCloseOrdersPanel = (open: boolean) => {
    if (open) return;
    void setModal(null);
    void setClientId(null);
    void setOrderId(null);
  };

  return (
    <div>
      <PageHeader
        title="Clientes"
        subtitle="Consulta y gestiona los clientes de tus pedidos"
        action={{ label: 'Crear cliente', onClick: handleCreateClient }}
      />

      <div className="mt-3">
        <ClientsTable
          handleSelectClientId={handleSelectClientId}
          handleViewClientOrders={handleViewClientOrders}
        />
      </div>

      {modal === 'create' && (
        <CreateClientModal
          open={modal === 'create'}
          onOpenChange={(open) => setModal(open ? 'create' : null)}
        />
      )}

      {modal === 'update' && clientId && (
        <UpdateClientModal
          open={modal === 'update'}
          onOpenChange={(open) => {
            void setModal(open ? 'update' : null);
            if (!open) void setClientId(null);
          }}
          id={clientId}
        />
      )}

      {modal === 'orders' && clientId && (
        <ClientOrdersPanel
          open={modal === 'orders'}
          onOpenChange={handleCloseOrdersPanel}
          clientId={clientId}
          selectedOrderId={orderId}
          onSelectOrder={(id) => void setOrderId(id)}
          onClearOrder={() => void setOrderId(null)}
        />
      )}
    </div>
  );
}
