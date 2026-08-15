# Service documentation versions

Newest first. Each entry records what changed in the docs and an API snapshot congruent with that version. Product/setup detail lives in [`README.md`](./README.md); coding conventions live in [`AGENTS.md`](./AGENTS.md).

---

## 2026-08-15 — Steven Cardona

- Dashboard read-only analytics module: date-range KPIs, sales over time, status distribution, top products, sales by category, sales by city
- Sales split into totales (all except cancelled) and entregadas (delivered only)
- Range is inclusive calendar dates in `America/Bogota` via `startDate` / `endDate`

### API snapshot (as of this version)

- **New module:** `/api/v1/dashboard` (`ADMIN` | `SELLER`)
  - `GET /kpis`
  - `GET /sales-over-time`
  - `GET /status-distribution`
  - `GET /top-products`
  - `GET /sales-by-category`
  - `GET /sales-by-city`
- **Live modules:** health, auth/login, auth/users, auth/roles, categories, products, clients, dashboard, orders, shipping-methods
- Prior snapshot retained below for 2026-08-06i

---

## 2026-08-06i — Steven Cardona

- Infrastructure regrouped by context: `auth/`, `http/`, `errors/`, `ports/` (was `iRepositories/`), plus existing `pagination/`, `cache/`, `sockets/`, `config/`, `utils/`, `scripts/`
- Shallow barrel imports: `@/infrastructure/auth|http|errors|ports|pagination|cache|config|utils`
- Shipping BC folders unified to `shipping-methods` across domain, persistence, ports, and Prisma models
- `Category.prisma` moved under `prisma/models/categories/`
- `CancelOrderPersistDTO` → `CancelOrderPayload` in `orders/types/payload/`
- Removed unused `TokenService` and duplicate `infrastructure/utils/decimal.ts`
- AGENTS updated for infrastructure layout and barrel paths

### API snapshot (as of this version)

- Unchanged routes vs 2026-08-06h
- **Live modules:** health, auth/login, auth/users, auth/roles, categories, products, clients, orders, shipping-methods
- Prior snapshot retained below for 2026-08-06h

---

## 2026-08-06h — Steven Cardona

- Pagination reorganized under `infrastructure/types/pagination/` (constants / interfaces / helpers)
- ORM-agnostic `PaginationQuery` (`offset`/`limit`/`sort`/`criteria`) replaces Prisma-shaped `PaginationRepoParams`
- Ports and use cases no longer take/build Prisma `WhereInput` / `OrderBy`; mapping lives in `*-paginated.mapper.ts` next to each repository
- AGENTS: pagination path + Prisma boundary for list queries

### API snapshot (as of this version)

- Unchanged routes vs 2026-08-06g (HTTP paginated JSON shape unchanged)
- **Live modules:** health, auth/login, auth/users, auth/roles, categories, products, clients, orders, shipping-methods
- Prior snapshot retained below for 2026-08-06g

---

## 2026-08-06g — Steven Cardona

- Order status transitions enforced (`domain/orders/order.transitions.ts`); cancel only from pending/processing
- Cancel maps API `reason` → persist `notes` via `CancelOrderPayload`
- Order calculations split under `application/orders/shared/calculations/` (models vs functions)
- `infrastructure/utils` reorganized into money/parse/validation/decimal + barrel; `roundMoney` shared
- AGENTS clone path updated to `shared/calculations/`

### API snapshot (as of this version)

- Unchanged routes vs 2026-08-06f
- **Live modules:** health, auth/login, auth/users, auth/roles, categories, products, clients, orders, shipping-methods
- Prior snapshot retained below for 2026-08-06f

---

## 2026-08-06f — Steven Cardona

- Domain entities enriched with relations + `XToDomain` mappers (`RoleToDomain`, `OrderToDomain`, …)
- Repositories map every Prisma result through `XToDomain`; ports and use cases return domain entities only
- Presentation `output/` mappers accept domain entities (Decimal already stringified in domain)
- Application `shared/testing` fixtures return domain shapes
- AGENTS: include types are repo-internal; application must not return Prisma payloads

### API snapshot (as of this version)

- Unchanged routes vs 2026-08-06e
- **Live modules:** health, auth/login, auth/users, auth/roles, categories, products, clients, orders, shipping-methods
- Prior snapshot retained below for 2026-08-06e

---

## 2026-08-06e — Steven Cardona

- Moved repository ports from `persistence/types/interfaces/` to `infrastructure/iRepositories/{bc}/`
- Moved domain constants from `persistence/types/constants/` into `domain/{bc}/{resource}.constants.ts` (`role`, `client`, `order` incl. `PaymentMethod`)
- Removed `persistence/types/` entirely
- AGENTS updated for new port and constant paths

### API snapshot (as of this version)

- Unchanged routes vs 2026-08-06d
- **Live modules:** health, auth/login, auth/users, auth/roles, categories, products, clients, orders, shipping-methods
- Prior snapshot retained below for 2026-08-06d

---

## 2026-08-06d — Steven Cardona

- Relocated all `*.usecase.test.ts` from colocated use-case folders into `domain/{bc}/test/`
- Auth nested as `domain/auth/roles/test/` and `domain/auth/users/test/`; shipping-methods → `domain/shipping-methods/test/`
- Application `shared/testing` fixtures/mocks and calculation helpers stay under application
- Non-use-case tests (`order.chart.test.ts`, infrastructure) unchanged
- AGENTS updated for the new test path convention

### API snapshot (as of this version)

- Unchanged routes vs 2026-08-06c
- **Live modules:** health, auth/login, auth/users, auth/roles, categories, products, clients, orders, shipping-methods
- Prior snapshot retained below for 2026-08-06c

---

## 2026-08-06c — Steven Cardona

- Moved HTTP response DTOs + mappers from `application/.../shared/` into `presentation/.../output/`
- Use cases now return persistence include types; controllers map with `toXResponse` before JSON
- Popular products cache stores raw repo rows (not response DTOs)
- AGENTS updated: presentation owns output mapping; application must not map API responses

### API snapshot (as of this version)

- Unchanged routes vs 2026-08-06b
- **Live modules:** health, auth/login, auth/users, auth/roles, categories, products, clients, orders, shipping-methods
- Prior snapshot retained below for 2026-08-06b

---

## 2026-08-06b — Steven Cardona

- Mounted `/api/v1/orders` CRUD (list, paginated, get-by-id, create-with-items, update upsert, cancel)
- Order totals via `order.chart.ts` + `ORDER_TAX_PERCENT` / `ORDER_DISCOUNT_PERCENT` env
- Docs: README / AGENTS live inventory updated for orders

### API snapshot (as of this version)

- **Live modules:** health, auth/login, auth/users, auth/roles, categories, products, clients, orders, shipping-methods
- **Orders (ADMIN\|SELLER):** `GET /`, `GET /paginated`, `GET /:id`, `POST /`, `PATCH /:id`, `PATCH /:id/cancel`
- Prior snapshot retained below for 2026-08-06

---

## 2026-08-06 — Steven Cardona

- Rewrote README (EN): product, stack, setup, modules/routes inventory
- Rewrote AGENTS: live paths, endpoint flow, must-have checklist
- Corrected port location to `persistence/types/interfaces`
- Created this versions archive

### API snapshot (as of this version)

- **Live modules:** health, auth/login, auth/users, auth/roles, categories, products, clients, shipping-methods
- **Bases:** `/health`, `/api/v1/auth/login`, `/api/v1/auth/users`, `/api/v1/auth/roles`, `/api/v1/categories`, `/api/v1/products`, `/api/v1/clients`, `/api/v1/shipping-methods`
- **Login:** `POST /` (public)
- **Users (ADMIN):** `GET /`, `GET /paginated`, `GET /:id`, `POST /`, `PATCH /:id`
- **Roles (ADMIN):** `GET /`, `GET /:id`, `POST /`, `PATCH /:id`
- **Categories:** read ADMIN\|SELLER; write ADMIN — `GET /`, `GET /:id`, `POST /`, `PATCH /:id`
- **Products:** read ADMIN\|SELLER; write ADMIN — `GET /paginated`, `GET /:id`, `POST /`, `PATCH /:id`
- **Clients (ADMIN\|SELLER):** `GET /`, `GET /paginated`, `GET /:id`, `GET /:id/orders`, `POST /`, `PATCH /:id`
- **Shipping methods:** read ADMIN\|SELLER; write ADMIN — `GET /`, `GET /paginated`, `GET /:id`, `POST /`, `PATCH /:id`
- **Not yet:** dedicated orders HTTP module (order DTOs shared; client order history only)

---

## Prior

- Spanish README module guide + short English AGENTS (ports path outdated; modules mostly roles/users-focused)
