import { PageHeader } from '@/components/page-header';
import { useQueryState } from 'nuqs';
import CreateOrderPanel from './components/panels/CreateOrderPanel';
import ViewOrderPanel from './components/panels/ViewOrderPanel';
import OrdersTable from './components/tables/OrdersTable';

export default function OrdersView() {
  const [modal, setModal] = useQueryState('modal');
  const [orderId, setOrderId] = useQueryState('id');

  const handleSelectOrderId = (id: string) => {
    void setModal('view');
    void setOrderId(id);
  };

  const handleCreateOrder = () => {
    void setModal('create');
    void setOrderId(null);
  };

  const handleClosePanel = (open: boolean) => {
    if (open) return;
    void setModal(null);
    void setOrderId(null);
  };

  return (
    <div>
      <PageHeader
        title="Pedidos"
        subtitle="Consulta y gestiona los pedidos de tus clientes"
        action={{ label: 'Crear pedido', onClick: handleCreateOrder }}
      />

      <div className="mt-3">
        <OrdersTable handleSelectOrderId={handleSelectOrderId} />
      </div>

      {modal === 'create' && (
        <CreateOrderPanel open={modal === 'create'} onOpenChange={handleClosePanel} />
      )}

      {modal === 'view' && orderId && (
        <ViewOrderPanel open={modal === 'view'} onOpenChange={handleClosePanel} id={orderId} />
      )}
    </div>
  );
}
