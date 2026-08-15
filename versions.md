# Versiones del monorepo

Qué incluye cada release del producto (web + service). El historial detallado de API y arquitectura del backend está en [`service/versions.md`](./service/versions.md).

---

## 2026-08-15 — Steven Cardona

Primera versión documentada del monorepo **order-flow-app**: SPA de administración + API REST para el flujo de pedidos.

### Producto

- **Auth:** login y logout; usuarios y roles (`ADMIN`, `SELLER`); JWT en el service y Zustand en el web.
- **Catálogo:** categorías, productos (incluye populares) y métodos de envío. Lectura para ADMIN y SELLER; escritura de catálogo solo ADMIN.
- **Clientes:** listado, paginación, detalle, historial de órdenes, create/update.
- **Órdenes:** listado, paginación, detalle, create con ítems, update (upsert de líneas), cancel. Totales con IVA/descuento de entorno. Transiciones de estado en dominio; cancel solo desde pending/processing.
- **Dashboard analítico (solo lectura):** KPIs, ventas en el tiempo, distribución por estado, top productos, ventas por categoría y por ciudad. Rango inclusive `startDate` / `endDate` en `America/Bogota`. Ventas totales (todas menos canceladas) vs entregadas.
- **Frontend:** mismas áreas de negocio; páginas delgadas que montan views de módulo; tablas paginadas, formularios (RHF + Zod), i18n, dashboard con Recharts. Catálogo y settings (users/roles) solo visibles para ADMIN.

### Stack

- **service:** Express 5, Prisma 7 (`@prisma/adapter-pg`), PostgreSQL, Zod, JWT, Jest, Redis opcional, Socket.IO declarado.
- **web:** React 19, Vite, TypeScript, Tailwind 4, shadcn / `@base-ui/react`, TanStack Query, axios, nuqs, react-hook-form, i18next, Recharts, Zustand.

### APIs montadas (`/api/v1`)

health, auth/login, auth/logout, auth/users, auth/roles, categories, products, clients, dashboard, orders, shipping-methods.
