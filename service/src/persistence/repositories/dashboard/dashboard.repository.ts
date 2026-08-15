import type { DashboardDateRange } from '@/application/dashboard/shared/dashboard-range.model';
import { DASHBOARD_TIMEZONE } from '@/domain/dashboard/dashboard.constants';
import type {
  DashboardCategorySales,
  DashboardCitySales,
  DashboardKpiTotals,
  DashboardSalesGranularity,
  DashboardSalesPoint,
  DashboardStatusCount,
  DashboardTopProduct,
} from '@/domain/dashboard/dashboard.entity';
import type { OrderStatus } from '@/domain/orders/order.constants';
import { IDashboardRepository } from '@/infrastructure/ports';
import { prisma } from '@/persistence/prisma/config/prisma';
import { Prisma } from '@/persistence/prisma/generated/prisma/client';

type MoneySql = { toString(): string } | number | string | null;

type KpiSqlRow = {
  total_sales: MoneySql;
  delivered_sales: MoneySql;
  order_count: number;
  pending_count: number;
  in_transit_count: number;
};

type SalesPointSqlRow = {
  period: string;
  total_sales: MoneySql;
  delivered_sales: MoneySql;
};

type StatusSqlRow = {
  status: OrderStatus;
  count: number;
};

type TopProductSqlRow = {
  product_id: string;
  name: string;
  image_url: string | null;
  sales: MoneySql;
};

type CategorySqlRow = {
  category_id: string;
  name: string;
  sales: MoneySql;
};

type CitySqlRow = {
  city: string;
  sales: MoneySql;
};

function toMoneyString(value: MoneySql): string {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed.toFixed(2) : '0.00';
}

function inBogotaDateRange(range: DashboardDateRange): Prisma.Sql {
  return Prisma.sql`(
    (o.created_at AT TIME ZONE ${DASHBOARD_TIMEZONE})::date >= ${range.startDate}::date
    AND (o.created_at AT TIME ZONE ${DASHBOARD_TIMEZONE})::date <= ${range.endDate}::date
  )`;
}

export class DashboardRepository implements IDashboardRepository {
  async getKpiTotals(range: DashboardDateRange): Promise<DashboardKpiTotals> {
    const [row] = await prisma.$queryRaw<KpiSqlRow[]>(Prisma.sql`
      SELECT
        COALESCE(SUM(o.total_price) FILTER (WHERE o.status <> 'cancelled'), 0) AS total_sales,
        COALESCE(SUM(o.total_price) FILTER (WHERE o.status = 'delivered'), 0) AS delivered_sales,
        COUNT(*) FILTER (WHERE o.status <> 'cancelled')::int AS order_count,
        COUNT(*) FILTER (WHERE o.status = 'pending')::int AS pending_count,
        COUNT(*) FILTER (WHERE o.status IN ('processing', 'shipped'))::int AS in_transit_count
      FROM orders o
      WHERE ${inBogotaDateRange(range)}
    `);

    return {
      totalSales: toMoneyString(row?.total_sales),
      deliveredSales: toMoneyString(row?.delivered_sales),
      orderCount: row?.order_count ?? 0,
      pendingCount: row?.pending_count ?? 0,
      inTransitCount: row?.in_transit_count ?? 0,
    };
  }

  async getSalesOverTime(
    range: DashboardDateRange,
    granularity: DashboardSalesGranularity,
  ): Promise<DashboardSalesPoint[]> {
    const rows =
      granularity === 'hour'
        ? await this.salesByHour(range)
        : await this.salesByDay(range);

    return rows.map((row) => ({
      period: row.period,
      totalSales: toMoneyString(row.total_sales),
      deliveredSales: toMoneyString(row.delivered_sales),
    }));
  }

  async getStatusCounts(range: DashboardDateRange): Promise<DashboardStatusCount[]> {
    const rows = await prisma.$queryRaw<StatusSqlRow[]>(Prisma.sql`
      SELECT o.status, COUNT(*)::int AS count
      FROM orders o
      WHERE ${inBogotaDateRange(range)}
      GROUP BY o.status
    `);

    return rows.map((row) => ({ status: row.status, count: row.count }));
  }

  async getTopProducts(range: DashboardDateRange, limit: number): Promise<DashboardTopProduct[]> {
    const rows = await prisma.$queryRaw<TopProductSqlRow[]>(Prisma.sql`
      SELECT
        p.id AS product_id,
        p.name,
        p.image_url,
        COALESCE(SUM(oi.total_price), 0) AS sales
      FROM order_items oi
      INNER JOIN orders o ON o.id = oi.order_id
      INNER JOIN products p ON p.id = oi.product_id
      WHERE ${inBogotaDateRange(range)}
        AND o.status <> 'cancelled'
      GROUP BY p.id, p.name, p.image_url
      ORDER BY sales DESC
      LIMIT ${limit}
    `);

    return rows.map((row) => ({
      productId: row.product_id,
      name: row.name,
      imageUrl: row.image_url,
      sales: toMoneyString(row.sales),
    }));
  }

  async getSalesByCategory(
    range: DashboardDateRange,
  ): Promise<Omit<DashboardCategorySales, 'percent'>[]> {
    const rows = await prisma.$queryRaw<CategorySqlRow[]>(Prisma.sql`
      SELECT
        c.id AS category_id,
        c.name,
        COALESCE(SUM(oi.total_price), 0) AS sales
      FROM order_items oi
      INNER JOIN orders o ON o.id = oi.order_id
      INNER JOIN products p ON p.id = oi.product_id
      INNER JOIN categories c ON c.id = p.category_id
      WHERE ${inBogotaDateRange(range)}
        AND o.status <> 'cancelled'
      GROUP BY c.id, c.name
      ORDER BY sales DESC
    `);

    return rows.map((row) => ({
      categoryId: row.category_id,
      name: row.name,
      sales: toMoneyString(row.sales),
    }));
  }

  async getSalesByCity(range: DashboardDateRange): Promise<DashboardCitySales[]> {
    const rows = await prisma.$queryRaw<CitySqlRow[]>(Prisma.sql`
      SELECT
        COALESCE(NULLIF(BTRIM(cl.city), ''), 'Sin ciudad') AS city,
        COALESCE(SUM(o.total_price), 0) AS sales
      FROM orders o
      INNER JOIN clients cl ON cl.id = o.client_id
      WHERE ${inBogotaDateRange(range)}
        AND o.status <> 'cancelled'
      GROUP BY 1
      ORDER BY sales DESC
    `);

    return rows.map((row) => ({
      city: row.city,
      sales: toMoneyString(row.sales),
    }));
  }

  private async salesByHour(range: DashboardDateRange): Promise<SalesPointSqlRow[]> {
    return prisma.$queryRaw<SalesPointSqlRow[]>(Prisma.sql`
      SELECT
        to_char(bucket AT TIME ZONE ${DASHBOARD_TIMEZONE}, 'YYYY-MM-DD"T"HH24:00:00') AS period,
        COALESCE(SUM(o.total_price) FILTER (WHERE o.status <> 'cancelled'), 0) AS total_sales,
        COALESCE(SUM(o.total_price) FILTER (WHERE o.status = 'delivered'), 0) AS delivered_sales
      FROM generate_series(
        (${range.startDate}::timestamp AT TIME ZONE ${DASHBOARD_TIMEZONE}),
        (${range.startDate}::timestamp AT TIME ZONE ${DASHBOARD_TIMEZONE}) + interval '23 hours',
        interval '1 hour'
      ) AS bucket
      LEFT JOIN orders o
        ON o.created_at >= bucket
       AND o.created_at < bucket + interval '1 hour'
      GROUP BY bucket
      ORDER BY bucket
    `);
  }

  private async salesByDay(range: DashboardDateRange): Promise<SalesPointSqlRow[]> {
    return prisma.$queryRaw<SalesPointSqlRow[]>(Prisma.sql`
      SELECT
        to_char(d::date, 'YYYY-MM-DD') AS period,
        COALESCE(SUM(o.total_price) FILTER (WHERE o.status <> 'cancelled'), 0) AS total_sales,
        COALESCE(SUM(o.total_price) FILTER (WHERE o.status = 'delivered'), 0) AS delivered_sales
      FROM generate_series(${range.startDate}::date, ${range.endDate}::date, interval '1 day') AS d
      LEFT JOIN orders o
        ON (o.created_at AT TIME ZONE ${DASHBOARD_TIMEZONE})::date = d::date
      GROUP BY d
      ORDER BY d
    `);
  }
}
