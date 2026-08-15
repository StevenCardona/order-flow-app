# Service architecture conventions

Clean Architecture light for Express + Prisma. Follow this file when adding or changing API modules.

**Clone references**

| Pattern | Clone from |
|---------|------------|
| Simple admin CRUD | `application/auth/roles/` + `presentation/auth/roles/` (incl. `output/` + `request/`) |
| Role-gated read vs admin write | `categories/` or `shipping-methods/` |
| Pagination | `users/`, `products/`, `clients/`, or `shipping-methods/` |
| Nested create + paginated list | `orders/` (+ `application/orders/shared/calculations/`) |
| Nested read + shared sibling DTOs | `clients` (`/:id/orders`) + `presentation/orders/output/` |
| Read-only date-range analytics | `dashboard/` (KPIs, series, rankings; SQL in `persistence/repositories/dashboard/`) |

Live APIs: health, auth/login, auth/users, auth/roles, categories, products (incl. `/popular`), clients, dashboard (`/kpis`, `/sales-over-time`, `/status-distribution`, `/top-products`, `/sales-by-category`, `/sales-by-city`), orders, shipping-methods. Full route inventory: [`README.md`](./README.md). Doc history: [`versions.md`](./versions.md).

---

## Folders to analyze first

When implementing a new resource or endpoint, read in this order:

1. A matching clone slice (see table above)
2. Ports: `src/infrastructure/ports/` (import from `@/infrastructure/ports`)
3. Implementations + `types/include` / `types/payload`: `src/persistence/repositories/`
4. Domain entity + constants: `src/domain/{bc}/` (`{resource}.entity.ts`, `{resource}.constants.ts`)
5. Shared infra: `@/infrastructure/auth` (`authenticate` / `authorize`, JWT/Hash), `@/infrastructure/errors`, ORM-agnostic pagination (`@/infrastructure/pagination`), `UserRoleName` (`domain/auth/roles/role.constants`)
6. Mount point: `src/app.ts` (HTTP middleware from `@/infrastructure/http`)

---

## Layers

```text
presentation/     HTTP — routes, controllers, composition (manual DI),
                  request/ (HTTP → use-case input), output/ (domain → HTTP DTOs)
application/      Use cases, input models, shared helpers/testing fixtures
                  (NO HTTP response mapping; NO use-case tests here;
                   return domain entities — not Prisma includes)
domain/           Entities + `XToDomain` mappers, `{resource}.constants.ts`,
                  use-case tests under `{bc}/test/`
infrastructure/   Context-grouped shared concerns:
                  auth/ (authenticate, authorize, JWT, Hash, JwtPayload),
                  http/ (error-handler, rate-limit),
                  errors/, ports/ (repository ports), pagination/,
                  cache/, sockets/, config/ (env), utils/, scripts/ (seed)
persistence/      Prisma schema/client, repository implementations,
                  per-module types/include + types/payload,
                  paginated query mappers (`*-paginated.mapper.ts`)
```

Do not import the Prisma client inside `application/`. Repositories load Prisma includes and return **domain entities** via `XToDomain`. Ports and use cases expose domain types only (`Promise<Role>`, `PaginatedResult<Order>`, …). Use cases must not import from `presentation/`.

**Pagination:** Shared contracts live under `infrastructure/pagination/` (`PaginationRequest`, `PaginationQuery`, `PaginatedResult`, helpers). Import from `@/infrastructure/pagination`. Ports accept `PaginationQuery<*PaginatedCriteria>` (ORM-free). Persistence maps `criteria`/`sort`/`offset`/`limit` → Prisma `where`/`orderBy`/`skip`/`take` in `*-paginated.mapper.ts` next to the repository. Use cases must not build Prisma where/orderBy.

**Input DTO vs write payload:** Application `*.model.ts` is **input only** (use-case input). Presentation `request/` builds those models from `req`. When the use case enriches data before the write (prices, hashes, generated numbers, upsert splits), define `{resource}.payload.ts` under `persistence/repositories/.../types/payload/` — e.g. `CreateOrderPayload`, `CreateUserPayload`, `CancelOrderPayload`. Ports/repos accept those payloads; do **not** call them DTOs and do **not** co-locate them with application models. Simple CRUD that passes the same `Create*DTO` through needs no payload twin. Persistence must not import application models for write contracts (define payloads as standalone interfaces).

Cache: inject `createCacheService()` from composition; use `CacheKeys.*` for keys; invalidate with `del` / `delByPrefix` from write use cases when needed. Redis is optional (`REDIS_URL`); without it the no-op cache is used. Cache **domain** payloads (or raw application shapes), not HTTP response DTOs.

Prefer shallow barrel imports: `@/infrastructure/auth`, `@/infrastructure/http`, `@/infrastructure/errors`, `@/infrastructure/ports`, `@/infrastructure/pagination`, `@/infrastructure/cache`, `@/infrastructure/config`, `@/infrastructure/utils`.

---

## Naming and paths

| Layer | Path pattern | Notes |
|-------|--------------|-------|
| Domain | `domain/{bc}/{resource}.entity.ts` | Interface + `XToDomain` (e.g. `RoleToDomain`); relations mirror includes |
| Domain constants | `domain/{bc}/{resource}.constants.ts` | e.g. `role.constants` (`UserRoleName`), `client.constants`, `order.constants` |
| Domain tests | `domain/{bc}/test/*.usecase.test.ts` | Auth: `domain/auth/{roles\|users}/test/`; shipping-methods → `domain/shipping-methods/test/` |
| Prisma model | `persistence/prisma/models/{bc}/{Resource}.prisma` | Table `@@map` plural snake_case (e.g. `categories/Category.prisma`, `shipping-methods/ShippingMethod.prisma`) |
| Include | `persistence/repositories/{module}/types/include/{resource}.include.ts` | Repo-internal query config only (not returned from ports). Auth: `auth/{roles\|users}/types/include/` |
| Write payload | `persistence/repositories/{module}/types/payload/{resource}.payload.ts` | Repo write contract when use case enriches beyond the input DTO (`CreateOrderPayload`, `CancelOrderPayload`, …). Not an HTTP DTO. Create `types/payload/` only when needed. |
| Port | `infrastructure/ports/{bc}/i{resource}.repository.ts` | Import via `@/infrastructure/ports`. Return **domain** entities; create/update/cancel may take `*Payload` when enriched; `getPaginated` takes `PaginationQuery<*Criteria>` |
| Repo impl | `persistence/repositories/{module}/{resource}.repository.ts` | Flat one level for single-resource BCs (`products/product.repository.ts`, `shipping-methods/shipping-method.repository.ts`). Auth keeps `auth/roles/`, `auth/users/`. Map via `XToDomain`; paginated lists use sibling `*-paginated.mapper.ts` |
| Pagination | `infrastructure/pagination/` | ORM-agnostic constants, interfaces, helpers; import from `@/infrastructure/pagination` |
| Paginated criteria | `{use-case}/*.model.ts` | `*ListFilters` + `*PaginatedCriteria` (`filters` ∪ `searchTerm`) |
| Paginated mapper | `persistence/repositories/{module}/{resource}-paginated.mapper.ts` | Criteria/sort → Prisma where/orderBy only; stays next to the repository |
| Application folder | `application/{bc-or-module}/{plural}/` | Plural: `roles/`, `clients/`, `shipping-methods/` |
| Use case | `{use-case}/` under that folder | Singular kebab: `create-role/`, `get-clients-paginated/`; returns domain |
| Input model | `{use-case}/*.model.ts` | Use-case input DTOs only — no repository write shapes |
| Shared (application) | `.../shared/` | Testing helpers (domain fixtures), calculations (`shared/calculations/`), events — **not** HTTP DTOs |
| HTTP | `presentation/.../{plural}/` | `{plural}.composition.ts`, `.controller.ts`, `.routes.ts` |
| Request builders | `presentation/.../{plural}/request/{action}.request.ts` | One file per action; exports `{action}Request(req)` → use-case input |
| Output DTOs | `presentation/.../{plural}/output/` | Map **domain** → `{resource}.response.ts` |
| REST samples | `http/.../{plural}.rest` | Optional |
| Tests | `domain/{bc}/test/*.usecase.test.ts` | Mock the port; assert domain fields; import SUT via `@/application/...` |

- Wire `new Repository()` and use cases **only** in `*.composition.ts`, never in routes.
- HTTP paths stay **plural** (`/api/v1/auth/roles`, `/api/v1/clients`, `/api/v1/shipping-methods`).
- Controllers: `request/` builder → `execute` → assign mapped `data` via `output/` → `res.json({ success: true, data })`. Do not parse query/body or map inline inside `json()`.

---

## Create endpoint / new resource flow

```mermaid
flowchart TD
  prisma[Prisma model + migrate + generate]
  domain[Domain entity]
  include[types/include]
  writePayload[types/payload if enriched]
  port[IResourceRepository]
  repo[ResourceRepository]
  uc[Use cases + input models + domain tests]
  output[presentation output mapper + response DTO]
  request[presentation request builders]
  http[composition + controller + routes]
  mount[Mount in app.ts]
  rest[Optional http/*.rest]
  prisma --> domain --> include --> writePayload --> port --> repo --> uc --> output --> request --> http --> mount --> rest
```

1. Prisma model under `persistence/prisma/models/` → `npx prisma migrate dev` → `prisma generate`
2. Domain entity interface + `XToDomain` (relations + Decimal→string as needed)
3. `{module}/types/include/{resource}.include.ts` (query config only)
4. `{module}/types/payload/{resource}.payload.ts` only when the use case builds a write shape richer than the input DTO
5. `I{Resource}Repository` port returning domain entities (accept `*Payload` when step 4 applies); export from `infrastructure/ports`
6. `{Resource}Repository` at `{module}/{resource}.repository.ts` (flat; Auth keeps nested roles/users): Prisma query → `XToDomain`
7. Use cases (`execute` returns domain entities), input-only `*.model.ts` when needed, `shared/testing` mocks + `domain/{bc}/test/*.usecase.test.ts`
8. `presentation/.../output/{resource}.response.ts` + `.mapper.ts` (domain → HTTP DTO)
9. `presentation/.../request/{action}.request.ts` builders (HTTP → use-case input)
10. `*.composition.ts` → controller (`request` → UC → mapped `data`) → routes with `authenticate` / `authorize` from `@/infrastructure/auth`
11. Mount in `src/app.ts`
12. Optional `http/**/*.rest` examples

---

## Must be present when creating

For each new resource slice / endpoint set:

| Piece | Requirement |
|-------|-------------|
| Use case | Class with `execute`; throw `NotFoundError` / `ConflictError` / etc.; return **domain** entities |
| Input model | `*.model.ts` for create/update/paginated filters (input DTO only) |
| Write payload | `{module}/types/payload/{resource}.payload.ts` when create/update needs enrichment (not co-located with `*.model.ts`) |
| Request builder | `presentation/.../request/{action}.request.ts` — parses `req` into the use-case input |
| Output mapper + response | `presentation/.../output/{resource}.mapper.ts` + `.response.ts` (from domain) |
| Unit tests | `domain/{bc}/test/*.usecase.test.ts` with mocked `I*Repository` (assert domain fields, not API DTOs) |
| Controller | `try/catch` → `next(error)`; `const request = …Request(req)`; `const data = toXResponse(result)`; `res.status(...).json({ success: true, data })` |
| Routes | Relative paths; apply `authenticate` and `authorize(UserRoleName.…)` from `@/infrastructure/auth` |
| Composition | All constructors / DI |
| App mount | Registered in `app.ts` |
| Prisma boundary | No Prisma client imports in `application/`; no include types returned from ports/use cases; pagination mapping only in persistence |
| Presentation boundary | No `presentation/` imports from `application/` |

### Authz defaults (match existing modules)

| Area | Read | Write |
|------|------|-------|
| Auth users / roles | ADMIN | ADMIN |
| Categories, products, shipping-methods | ADMIN \| SELLER | ADMIN |
| Clients / orders (incl. create/update/cancel) | ADMIN \| SELLER | ADMIN \| SELLER |
| Dashboard analytics | ADMIN \| SELLER | — |
| Login | Public | — |

---

## Do not

- Put repository ports under `persistence/` (ports live in `infrastructure/ports/`)
- Put domain constants under `persistence/` (use `domain/{bc}/{resource}.constants.ts`)
- Return Prisma include types from ports or use cases (map with `XToDomain` in the repository)
- Build Prisma `where` / `orderBy` in use cases (use `PaginationQuery` + persistence `*-paginated.mapper.ts`)
- Wire repositories or use cases inside route files
- Map HTTP response DTOs inside use cases
- Put API `*.response.ts` / `*.mapper.ts` under `application/.../shared/`
- Put repository write `*Payload` types in application `*.model.ts` (they belong under `types/payload/`)
- Nest a redundant singular folder under plural for single-resource modules (use flat `products/product.repository.ts`; keep Auth `roles`/`users` nesting)
- Call write contracts `*DTO` when they never cross HTTP (use `*Payload`)
- Parse query/body or map responses inline inside `res.json(...)` in controllers (use `request/` + assign `data` first)
- Skip domain `*/test/` use-case tests
- Invent Docker/ESLint/Prettier setup unless asked
- Assume `socket.io` or `pino` are active (declared, not wired)

---

Last updated: 2026-08-06 — Steven Cardona
