import { PageHeader } from '@/components/page-header';
import { useQueryState } from 'nuqs';
import CreateProductModal from './components/modals/CreateProductModal';
import UpdateProductModal from './components/modals/UpdateProductModal';
import ProductsTable from './components/tables/ProductsTable';

export default function ProductsView() {
  const [modal, setModal] = useQueryState('modal');
  const [productId, setProductId] = useQueryState('id');

  const handleSelectProductId = (id: string) => {
    setModal('update');
    setProductId(id);
  };

  const handleCreateProduct = () => {
    setModal('create');
    setProductId(null);
  };

  return (
    <div>
      <PageHeader
        title="Productos"
        subtitle="Gestiona catálogo, precios, SKU y categorías"
        action={{ label: 'Crear producto', onClick: handleCreateProduct }}
      />

      <div className="mt-3">
        <ProductsTable handleSelectProductId={handleSelectProductId} />
      </div>

      {modal && (
        <CreateProductModal
          open={modal == 'create'}
          onOpenChange={(open) => setModal(open ? 'create' : null)}
        />
      )}

      {modal && productId && (
        <UpdateProductModal
          open={modal == 'update'}
          onOpenChange={(open) => {
            setModal(open ? 'update' : null);
            setProductId(null);
          }}
          id={productId}
        />
      )}
    </div>
  );
}
