import { PageHeader } from '@/components/page-header/PageHeader';
import { DashboardDateRangePicker } from './components/DashboardDateRangePicker';
import { KpiCards } from './components/KpiCards';
import { SalesByCategoryCard } from './components/SalesByCategoryCard';
import { SalesByCityCard } from './components/SalesByCityCard';
import { SalesOverTimeCard } from './components/SalesOverTimeCard';
import { StatusDistributionCard } from './components/StatusDistributionCard';
import { TopProductsCard } from './components/TopProductsCard';
import { useDashboardDateRange } from './hooks/useDashboardDateRange';
import { useDashboardKpis } from './hooks/useDashboardKpis';
import { useDashboardSalesByCategory } from './hooks/useDashboardSalesByCategory';
import { useDashboardSalesByCity } from './hooks/useDashboardSalesByCity';
import { useDashboardSalesOverTime } from './hooks/useDashboardSalesOverTime';
import { useDashboardStatusDistribution } from './hooks/useDashboardStatusDistribution';
import { useDashboardTopProducts } from './hooks/useDashboardTopProducts';

export default function DashboardView() {
  const { range, setRange } = useDashboardDateRange();
  const kpis = useDashboardKpis(range);
  const salesOverTime = useDashboardSalesOverTime(range);
  const statusDistribution = useDashboardStatusDistribution(range);
  const topProducts = useDashboardTopProducts(range);
  const salesByCategory = useDashboardSalesByCategory(range);
  const salesByCity = useDashboardSalesByCity(range);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <PageHeader
            title="Resumen del negocio"
            subtitle="Indicadores del rango seleccionado. Las ventas totales excluyen cancelados; las entregadas solo cuentan pedidos entregados."
          />
        </div>
        <div className="sm:mt-8">
          <DashboardDateRangePicker value={range} onChange={setRange} />
        </div>
      </div>

      <KpiCards data={kpis.data} isLoading={kpis.isLoading} isError={kpis.isError} />

      <div className="grid gap-3 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesOverTimeCard
            data={salesOverTime.data}
            isLoading={salesOverTime.isLoading}
            isError={salesOverTime.isError}
          />
        </div>
        <StatusDistributionCard
          data={statusDistribution.data}
          isLoading={statusDistribution.isLoading}
          isError={statusDistribution.isError}
        />
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <TopProductsCard
          data={topProducts.data}
          isLoading={topProducts.isLoading}
          isError={topProducts.isError}
        />
        <SalesByCategoryCard
          data={salesByCategory.data}
          isLoading={salesByCategory.isLoading}
          isError={salesByCategory.isError}
        />
        <SalesByCityCard
          data={salesByCity.data}
          isLoading={salesByCity.isLoading}
          isError={salesByCity.isError}
        />
      </div>
    </div>
  );
}
