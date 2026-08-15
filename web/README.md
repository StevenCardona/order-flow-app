# Web

SPA de administración del **flujo de pedidos**. Habla con la API en `service` (`VITE_API_URL`).

## Qué hace

Pantallas autenticadas para dashboard, órdenes, clientes, catálogo (productos, categorías, métodos de envío) y settings (usuarios, roles). Login público. Catálogo y settings solo para rol **ADMIN**.

## Stack

- React 19, Vite, TypeScript
- Tailwind 4, shadcn + `@base-ui/react`, lucide-react
- TanStack Query, axios (`@/lib/apis/api`)
- Zustand (`authStore`), nuqs (query de paginación/filtros)
- react-hook-form + Zod, i18next, Recharts, sonner

## Setup

```bash
npm install
```

Variable: `VITE_API_URL` (base del service, p. ej. `http://localhost:5500`).

```bash
npm run dev      # Vite, suele ser :5173
npm run build
npm run lint
```

El CORS del service debe permitir el origen de Vite (`CORS_ORIGIN`).

## Rutas

Definidas en [`src/App.tsx`](./src/App.tsx). `RouteGuard` + `PublicLayout` / `AuthLayout`.

| Path | Quién | Página |
|------|--------|--------|
| `/login` | Público | Login |
| `/` | ADMIN \| SELLER | Dashboard |
| `/orders` | ADMIN \| SELLER | Órdenes |
| `/clients` | ADMIN \| SELLER | Clientes |
| `/catalog/products` | ADMIN | Productos |
| `/catalog/categories` | ADMIN | Categorías |
| `/catalog/shipping-methods` | ADMIN | Métodos de envío |
| `/settings/users` | ADMIN | Usuarios |
| `/settings/roles` | ADMIN | Roles |

Hay redirects desde paths cortos (`/products` → `/catalog/products`, etc.). El resto cae a `/login`.

## Arquitectura

Separación **ruta vs feature**:

```text
pages/{área}/*Page.tsx     Entrada de router: solo importa y renderiza el View
modules/{bc}/              Toda la feature
  {Resource}View.tsx
  apis/                    *Apis.ts + *Keys.ts
  hooks/                   useX, usePaginatedX, useCreateX, useUpdateX
  types/                   DTOs, schemas Zod, tipos paginados
  forms/                   Create/Update forms
  components/              tables, modals, panels, selectors, badges, fields…
lib/                       Cliente HTTP, QueryProvider, pagination, security, stores
components/                UI compartida (shadcn, fields, table-paginated, form-dialog, menus)
```

Una `*Page` no contiene lógica de negocio. Ejemplo: `ClientsPage` → `ClientsView`.

```text
src/
  pages/clients/ClientsPage.tsx
  modules/clients/
    ClientsView.tsx
    apis/ClientsApis.ts
    apis/ClientsKeys.ts
    hooks/usePaginatedClients.ts
    types/Clients.ts
    forms/
    components/tables|modals|panels|selectors/
  lib/apis/api.ts
  lib/pagination/
  lib/security/
  lib/stores/authStore.ts
```

Catálogo se agrupa: `modules/catalog/{products,categories,shipping-methods}` y `pages/catalog/...`. Auth de administración: `modules/auth/{users,roles}`. Login: `modules/public/login`.

## Flujo de datos

```text
View / Table
  → hook (TanStack Query)
    → *Apis (axios via api / authClient)
      → GET|POST|PATCH /api/v1/...
  → queryKey desde *Keys (invalidación tras mutations)
```

- Cliente autenticado: token desde `authStore` (interceptor en `lib/apis/api.ts`).
- Paginación: `lib/pagination` + nuqs (`usePaginationQueryState`, `buildPaginationQuery`) alineado al `GET /paginated` del service.
- Formularios: schema Zod en `types/` o `*FormSchema.ts`; RHF + `@hookform/resolvers`.

## Nombramiento

| Pieza | Convención | Ejemplo |
|-------|------------|---------|
| Página | PascalCase `*Page` | `ClientsPage` |
| View | PascalCase `{Resource}View` | `ClientsView` |
| APIs | `X_APIS` o `CLIENTS_APIS` + objeto de métodos | `getPaginated`, `create` |
| Query keys | `{Resource}Keys` | `ClientsKeys.paginated(params)` |
| Hooks | `use` + verbo/recurso | `usePaginatedClients`, `useCreateClient` |
| Tipos | PascalCase en `types/` | `Client`, `CreateClientDTO`, `ClientPaginated` |
| Componentes de feature | carpeta por tipo | `components/tables/ClientsTable.tsx` |
| Paths de módulo | kebab-case en carpetas | `shipping-methods` |
| Alias | `@/` → `src/` | `@/modules/clients/ClientsView` |

Endpoints del módulo deben coincidir con el service (`const BASE_API = '/api/v1/clients'`).

## UI compartida

- `components/ui/` — primitivas shadcn / Base UI (no lógica de dominio)
- `components/fields/` — inputs de formulario reutilizables (`TextField`, `NumberField`, …)
- `components/table-paginated/` — tabla + filtros + search
- `components/form-dialog/` — diálogo de create/update
- `components/page-header/`
- `components/menu/` — sidebar admin, top navbar, user menu

## Cómo añadir una pantalla

1. Endpoints listos en el service.
2. `modules/{bc}/apis/*Apis.ts` + `*Keys.ts` + `types/`.
3. Hooks de query/mutation (invalidar `*Keys` al mutar).
4. View + table/forms/modals.
5. `pages/.../*Page.tsx` que solo monta el View.
6. Registrar la ruta en `App.tsx` (y el ítem de menú). Respetar ADMIN vs SELLER como el resto de rutas.

## Forma de trabajar

- No meter fetch ni tablas dentro de `pages/`.
- No duplicar el cliente axios: usar `@/lib/apis/api`.
- Mantener query keys estables y centralizadas para invalidación.
- Reutilizar `table-paginated` y fields en vez de inventar otra tabla por módulo.
- El contrato HTTP es el del service (`success` + `data`); tipos del módulo reflejan los response DTOs, no Prisma.
