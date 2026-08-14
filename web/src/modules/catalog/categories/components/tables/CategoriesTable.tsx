import { ActiveStatusBadge } from '@/components/custom/presentation/active-badge';
import RenderGenericTable from '@/components/tables/RenderGenericTable';
import { Button } from '@/components/ui/button';
import { TableCell, TableHead, TableRow } from '@/components/ui/table';
import { ChevronRight, PencilSparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCategories } from '../../hooks/useCategories';
import CategoryMark from '../CategoryMark';

interface CategoriesTableProps {
  allCategories: string | null;
  handleSelectCategoryId: (id: string) => void;
}

export default function CategoriesTable({ allCategories, handleSelectCategoryId }: CategoriesTableProps) {
  const navigate = useNavigate();
  const {
    data: categoriesList = [],
    isLoading,
    isError,
    isSuccess,
    error,
  } = useCategories(allCategories !== 'true');

  const columns = [
    <TableHead key="category">Categoría</TableHead>,
    <TableHead key="color">Color</TableHead>,
    <TableHead key="status">Estado</TableHead>,
    <TableHead key="actions">Acciones</TableHead>,
  ];

  return (
    <RenderGenericTable
      columns={columns}
      error={error}
      data={categoriesList}
      emptyMessage="Crea tu primera categoría"
      isLoading={isLoading}
      isError={isError}
      isSuccess={isSuccess}
    >
      {categoriesList.map((category) => (
        <TableRow key={category.id}>
          <TableCell>
            <div className="flex min-w-0 items-center gap-3">
              <CategoryMark icon={category.icon} color={category.color} />
              <div className="grid min-w-0 leading-tight">
                <span className="truncate font-medium">{category.name}</span>
                <span className="truncate text-xs text-muted-foreground">{category.description}</span>
              </div>
            </div>
          </TableCell>

          <TableCell>
            {category.color ? (
              <div className="flex items-center gap-2">
                <span
                  className="size-4 shrink-0 rounded-sm border border-border"
                  style={{ backgroundColor: category.color }}
                />
                <span className="font-mono text-xs text-muted-foreground">{category.color}</span>
              </div>
            ) : (
              <span className="text-xs text-muted-foreground">Sin color</span>
            )}
          </TableCell>

          <TableCell>
            <ActiveStatusBadge
              isActive={category.isActive}
              activeLabel={'Activo'}
              inactiveLabel={'Inactivo'}
            />
          </TableCell>

          <TableCell>
            <div className="flex items-center">
              <Button
                title="Editar categoría"
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={() => handleSelectCategoryId(category.id)}
              >
                <PencilSparkles />
              </Button>
              <Button
                title="Ver productos"
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={() => navigate(`/catalog/products?categoryId=${category.id}`)}
              >
                <ChevronRight />
              </Button>
            </div>
          </TableCell>
        </TableRow>
      ))}
    </RenderGenericTable>
  );
}
