import { PageHeader } from '@/components/page-header';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useQueryState } from 'nuqs';
import CreateCategoryModal from './components/modals/CreateCategoryModal';
import UpdateCategoryModal from './components/modals/UpdateCategoryModal';
import CategoriesTable from './components/tables/CategoriesTable';

export default function CategoriesView() {
  const [allCategories, setAllCategories] = useQueryState('allCategories');

  const [modal, setModal] = useQueryState('modal');
  const [categoryId, setCategoryId] = useQueryState('id');

  const handleSelectCategoryId = (id: string) => {
    setModal('update');
    setCategoryId(id);
  };

  const handleCreateCategory = () => {
    setModal('create');
    setCategoryId(null);
  };

  return (
    <div>
      <PageHeader
        title="Categorías"
        subtitle="Organiza el catálogo por color, icono e imagen"
        action={{ label: 'Crear categoría', onClick: handleCreateCategory }}
      />

      <div className="mt-3">
        <div className="flex items-center space-x-2 mb-3">
          <Switch
            id="active-categories"
            checked={allCategories === 'true'}
            onCheckedChange={(checked) => setAllCategories(checked ? 'true' : null)}
          />
          <Label htmlFor="active-categories">Todas las categorías</Label>
        </div>

        <div>
          <CategoriesTable
            allCategories={allCategories}
            key={'categories-list-all'}
            handleSelectCategoryId={handleSelectCategoryId}
          />
        </div>
      </div>

      {modal && (
        <CreateCategoryModal
          open={modal == 'create'}
          onOpenChange={(open) => setModal(open ? 'create' : null)}
        />
      )}

      {modal && categoryId && (
        <UpdateCategoryModal
          open={modal == 'update'}
          onOpenChange={(open) => {
            setModal(open ? 'update' : null);
            setCategoryId(null);
          }}
          id={categoryId}
        />
      )}
    </div>
  );
}
