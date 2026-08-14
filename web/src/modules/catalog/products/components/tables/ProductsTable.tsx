import { ActiveStatusBadge } from '@/components/custom/presentation/active-badge';
import { PaginatedTable, SortableTableHead, type TableFilterItem } from '@/components/table-paginated';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { TableCell, TableHead, TableRow } from '@/components/ui/table';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { usePaginationQueryState } from '@/lib/pagination';
import CategoryBadge from '@/modules/catalog/categories/components/CategoryBadge';
import { useCategories } from '@/modules/catalog/categories/hooks/useCategories';
import { PencilSparkles } from 'lucide-react';
import { parseAsBoolean, parseAsString, useQueryState } from 'nuqs';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePaginatedProducts } from '../../hooks/usePaginatedProducts';
import type { ProductsListFilters } from '../../types/ProductPaginated';
import { formatCop } from '../../utils/formatCop';
import { getProductDiscount } from '../../utils/productDiscount';
import FragileBadge from '../FragileBadge';

interface ProductsTableProps {
  handleSelectProductId: (id: string) => void;
}

export default function ProductsTable({ handleSelectProductId }: ProductsTableProps) {
  const { params, setPage, setPageSize, setSearchTerm, setSort, reset } = usePaginationQueryState({
    defaultOrderBy: 'name',
    defaultOrder: 'asc',
  });

  const [isActive, setIsActive] = useQueryState(
    'isActive',
    parseAsBoolean.withOptions({ clearOnDefault: false }),
  );
  const [categoryId, setCategoryId] = useQueryState('categoryId', parseAsString);
  const [isActiveSynced, setIsActiveSynced] = useState(false);

  const { data: categories = [] } = useCategories(false);

  useEffect(() => {
    if (isActiveSynced) return;

    if (isActive === null) {
      void setIsActive(true, { history: 'replace' }).finally(() => setIsActiveSynced(true));
      return;
    }

    setIsActiveSynced(true);
  }, [isActive, isActiveSynced, setIsActive]);

  const categoryById = useMemo(() => new Map(categories.map((category) => [category.id, category])), [categories]);

  const filters = useMemo<ProductsListFilters | undefined>(() => {
    const next: ProductsListFilters = {};

    if (!isActiveSynced || isActive === true) {
      next.isActive = true;
    }

    if (categoryId) {
      next.categoryId = categoryId;
    }

    return Object.keys(next).length > 0 ? next : undefined;
  }, [categoryId, isActive, isActiveSynced]);

  const queryParams = useMemo(
    () => ({
      ...params,
      filters,
    }),
    [params, filters],
  );

  const { data, isLoading, isError, isSuccess, error, isFetching } = usePaginatedProducts(queryParams);

  const products = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 0;
  const page = data?.page ?? params.page;
  const pageSize = data?.pageSize ?? params.pageSize;

  const handleReset = useCallback(() => {
    reset();
    void setIsActive(true, { history: 'replace' });
    void setCategoryId(null, { history: 'replace' });
  }, [reset, setCategoryId, setIsActive]);

  const handleToggleAllProducts = useCallback(
    (checked: boolean) => {
      void setIsActive(checked ? null : true);
      setPage(1);
    },
    [setIsActive, setPage],
  );

  const selectedCategoryName = categoryById.get(categoryId ?? '')?.name;

  const filterItems: TableFilterItem[] = [
    {
      id: 'all-products',
      content: (
        <>
          <Switch
            id="all-products"
            checked={isActiveSynced && isActive !== true}
            onCheckedChange={handleToggleAllProducts}
          />
          <Label htmlFor="all-products">Todos los productos</Label>
        </>
      ),
    },
    {
      id: 'category',
      content: (
        <Select
          value={categoryId ?? 'all'}
          onValueChange={(value) => {
            void setCategoryId(value && value !== 'all' ? String(value) : null);
            setPage(1);
          }}
        >
          <SelectTrigger size="sm" className="min-w-44" aria-label="Filtrar por categoría">
            <SelectValue>{selectedCategoryName ?? 'Todas las categorías'}</SelectValue>
          </SelectTrigger>
          <SelectContent align="start" alignItemWithTrigger={false}>
            <SelectItem value="all">Todas las categorías</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ),
    },
  ];

  const columns = [
    <SortableTableHead
      key="name"
      label="Nombre"
      field="name"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <TableHead key="sku">SKU</TableHead>,
    <TableHead key="category">Categoría</TableHead>,
    <SortableTableHead
      key="price"
      label="Precio"
      field="price"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <TableHead key="isFragile">Es delicado</TableHead>,
    <SortableTableHead
      key="isActive"
      label="Estado"
      field="isActive"
      orderBy={params.orderBy}
      order={params.order}
      onSortChange={setSort}
    />,
    <TableHead key="acciones">Acciones</TableHead>,
  ];

  return (
    <PaginatedTable
      columns={columns}
      data={products}
      emptyMessage="Crea tu primer producto"
      error={error}
      isLoading={isLoading || (isFetching && products.length === 0)}
      isError={isError}
      isSuccess={isSuccess}
      page={page}
      pageSize={pageSize}
      total={total}
      totalPages={totalPages}
      searchTerm={params.searchTerm ?? ''}
      onSearchTermChange={setSearchTerm}
      onPageChange={setPage}
      onPageSizeChange={setPageSize}
      filters={filterItems}
      onResetFilters={handleReset}
      searchPlaceholder="Buscar por nombre, SKU o descripción…"
    >
      {products.map((product) => {
        const category = categoryById.get(product.categoryId);
        const discount = getProductDiscount(product.price, product.comparedPrice);
        const priceRow = (
          <div className="flex items-center gap-2">
            <span className="text-base font-medium tabular-nums">{formatCop(product.price)}</span>
            {discount ? (
              <>
                <span className="text-xs text-muted-foreground line-through tabular-nums">
                  {formatCop(product.comparedPrice)}
                </span>
                <Badge className="border-transparent bg-emerald-600/10 text-emerald-700 tabular-nums">
                  {Math.round(discount.percent)}%
                </Badge>
              </>
            ) : null}
          </div>
        );

        return (
          <TableRow key={product.id}>
            <TableCell>
              <div className="grid min-w-0 leading-tight">
                <span className="truncate font-medium">{product.name}</span>
                {product.description ? (
                  <span className="truncate text-xs text-muted-foreground">{product.description}</span>
                ) : null}
              </div>
            </TableCell>

            <TableCell>
              <span className="font-mono text-sm">{product.sku}</span>
            </TableCell>

            <TableCell>
              <CategoryBadge
                name={category?.name ?? product.category.name}
                icon={category?.icon}
                color={category?.color}
              />
            </TableCell>

            <TableCell>
              {discount ? (
                <Tooltip>
                  <TooltipTrigger className="w-full cursor-default text-left">{priceRow}</TooltipTrigger>
                  <TooltipContent>Descuento: {formatCop(discount.amount)}</TooltipContent>
                </Tooltip>
              ) : (
                priceRow
              )}
            </TableCell>

            <TableCell>{product.isFragile ? <FragileBadge /> : null}</TableCell>

            <TableCell>
              <ActiveStatusBadge isActive={product.isActive} activeLabel="Activo" inactiveLabel="Inactivo" />
            </TableCell>

            <TableCell>
              <Button
                title="Editar producto"
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={() => handleSelectProductId(product.id)}
              >
                <PencilSparkles />
              </Button>
            </TableCell>
          </TableRow>
        );
      })}
    </PaginatedTable>
  );
}
