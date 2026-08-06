# Service architecture conventions

Clean Architecture light for Express + Prisma. Follow this file when adding or changing API modules.

**Clone references**

| Pattern | Clone from |
|---------|------------|
| Simple admin CRUD | `application/auth/roles/` + `presentation/auth/roles/` |
| Role-gated read vs admin write | `categories/` or `shipping-methods/` |
| Pagination | `users/`, `products/`, `clients/`, or `shipping-methods/` |
| Nested create + paginated list | `orders/` (+ `application/orders/shared/order.chart.ts`) |
| Nested read + shared sibling DTOs | `clients` (`/:id/orders`) + `application/orders/shared/` |

Live APIs: health, auth/login, auth/users, auth/roles, categories, products (incl. `/popular`), clients, orders, shipping-methods. Full route inventory: [`README.md`](./README.md). Doc history: [`versions.md`](./versions.md).

---

## Folders to analyze first

When implementing a new resource or endpoint, read in this order:

1. A matching clone slice (see table above)
2. Ports: `src/persistence/types/interfaces/`
3. Implementations + includes: `src/persistence/repositories/`
4. Domain entity: `src/domain/{bc}/`
5. Shared infra: `authenticate` / `authorize`, `AppError` hierarchy, pagination types, `UserRoleName`
6. Mount point: `src/app.ts`

---

## Layers

```text
presentation/     HTTP — routes, controllers, composition (manual DI)
application/      Use cases, input models, mappers/responses, colocated tests
domain/           Entity interfaces (singular types, Prisma-free)
infrastructure/   Middleware, errors, JWT/Hash/Token, pagination helpers, seed,
                  optional Redis cache (`infrastructure/cache`, `ICacheService`)
                  (NOT repository ports)
persistence/      Prisma schema/client, includes, ports + repository implementations
```

Do not import the Prisma client inside `application/`. Use case code may depend on include/payload types that already live under `persistence/`.

Cache: inject `createCacheService()` from composition; use `CacheKeys.*` for keys; invalidate with `del` / `delByPrefix` from write use cases when needed. Redis is optional (`REDIS_URL`); without it the no-op cache is used.
---

## Naming and paths

| Layer | Path pattern | Notes |
|-------|--------------|-------|
| Domain | `domain/{bc}/{resource}.entity.ts` | Singular type: `Role`, `Client`, `Product` |
| Prisma model | `persistence/prisma/models/{bc}/{Resource}.prisma` | Table `@@map` plural snake_case |
| Include | `persistence/repositories/.../{resource}.include.ts` | e.g. `RoleWithAudit` |
| Port | `persistence/types/interfaces/{bc}/i{resource}.repository.ts` | Export `IRoleRepository` |
| Repo impl | `persistence/repositories/.../{resource}.repository.ts` | Class `RoleRepository` |
| Application folder | `application/{bc-or-module}/{plural}/` | Plural: `roles/`, `clients/` |
| Use case | `{use-case}/` under that folder | Singular kebab: `create-role/`, `get-clients-paginated/` |
| Shared DTOs | `.../shared/{resource}.{response,mapper}.ts` | Plus `shared/testing/` helpers |
| HTTP | `presentation/.../{plural}/` | `{plural}.composition.ts`, `.controller.ts`, `.routes.ts` |
| REST samples | `http/.../{plural}.rest` | Optional |
| Tests | `*.usecase.test.ts` next to the use case | Mock the port, not Prisma |

- Wire `new Repository()` and use cases **only** in `*.composition.ts`, never in routes.
- HTTP paths stay **plural** (`/api/v1/auth/roles`, `/api/v1/clients`, `/api/v1/shipping-methods`).

---

## Create endpoint / new resource flow

```mermaid
flowchart TD
  prisma[Prisma model + migrate + generate]
  domain[Domain entity]
  include[include.ts + payload type]
  port[IResourceRepository]
  repo[ResourceRepository]
  uc[Use cases + models + mapper + tests]
  http[composition + controller + routes]
  mount[Mount in app.ts]
  rest[Optional http/*.rest]
  prisma --> domain --> include --> port --> repo --> uc --> http --> mount --> rest
```

1. Prisma model under `persistence/prisma/models/` → `npx prisma migrate dev` → `prisma generate`
2. Domain entity interface
3. `{resource}.include.ts` next to the repository
4. `I{Resource}Repository` port
5. `{Resource}Repository` implementation using the include
6. Use cases (`execute`), input `*.model.ts` when needed, `shared` mapper/response, colocated `*.usecase.test.ts` + `shared/testing` mocks
7. `*.composition.ts` → controller → routes with `authenticate` / `authorize`
8. Mount in `src/app.ts`
9. Optional `http/**/*.rest` examples

---

## Must be present when creating

For each new resource slice / endpoint set:

| Piece | Requirement |
|-------|-------------|
| Use case | Class with `execute`; throw `NotFoundError` / `ConflictError` / etc. from infrastructure |
| Input model | `*.model.ts` for create/update/paginated filters when the use case takes a DTO |
| Mapper + response | `shared/{resource}.mapper.ts` + `.response.ts` |
| Unit tests | Colocated `*.usecase.test.ts` with mocked `I*Repository` |
| Controller | `try/catch` → `next(error)`; success `res.status(...).json({ success: true, data })` |
| Routes | Relative paths; apply `authenticate` and `authorize(UserRoleName.…)` |
| Composition | All constructors / DI |
| App mount | Registered in `app.ts` |
| Prisma boundary | No Prisma client imports in `application/` |

### Authz defaults (match existing modules)

| Area | Read | Write |
|------|------|-------|
| Auth users / roles | ADMIN | ADMIN |
| Categories, products, shipping-methods | ADMIN \| SELLER | ADMIN |
| Clients / orders (incl. create/update/cancel) | ADMIN \| SELLER | ADMIN \| SELLER |
| Login | Public | — |

---

## Do not

- Put repository ports under `infrastructure/`
- Wire repositories or use cases inside route files
- Skip colocated use-case tests
- Invent Docker/ESLint/Prettier setup unless asked
- Assume `socket.io` or `pino` are active (declared, not wired)

---

Last updated: 2026-08-06 — Steven Cardona
