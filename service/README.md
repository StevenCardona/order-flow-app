# Service

API REST del flujo de pedidos. Express + Prisma, **Clean Architecture light**.

Convenciones para agentes y checklist de un endpoint nuevo: [`AGENTS.md`](./AGENTS.md). Historial de docs/API: [`versions.md`](./versions.md).

## Qué hace

Expone `/health` y recursos bajo `/api/v1/...`. Los controladores parsean HTTP con `request/`, ejecutan un use case y mapean dominio a DTO con `output/`. La respuesta JSON es `{ success: true, data }`.

## Stack

- Express 5, TypeScript, path alias `@/`
- Prisma 7 + `@prisma/adapter-pg` (PostgreSQL)
- Zod, JWT (`jsonwebtoken`), bcrypt, helmet, cors, express-rate-limit
- Jest + SWC; Redis (`ioredis`) opcional — sin `REDIS_URL` el cache es no-op
- Socket.IO y Pino están en dependencias; no asumas que están cableados

## Setup

```bash
npm install
```

Variables en `.env` (cargadas desde la raíz del proyecto `service/`):

| Variable | Uso |
|----------|-----|
| `DATABASE_URL` | PostgreSQL (obligatoria) |
| `JWT_SECRET` | Firma JWT (obligatoria) |
| `JWT_EXPIRES_IN` | Default `2d` |
| `PORT` | Default `5500` |
| `CORS_ORIGIN` | Default `http://localhost:5173` |
| `REDIS_URL` | Opcional |
| `ORDER_TAX_PERCENT` | IVA de órdenes (default 19) |
| `ORDER_DISCOUNT_PERCENT` | Descuento global (default 0) |

```bash
npx prisma migrate dev
npx prisma generate   # también corre en postinstall
npm run db:seed
npm run dev           # tsx watch src/server.ts
npm run test
npm run typecheck
```

Muestras HTTP: `http/**/*.rest`.

## Módulos y authz

Montaje en [`src/app.ts`](./src/app.ts).

| Área | Base | Lectura | Escritura |
|------|------|---------|-----------|
| Health | `GET /health` | Público | — |
| Login | `/api/v1/auth/login` | Público `POST /` | — |
| Logout | `/api/v1/auth/logout` | Autenticado | — |
| Users | `/api/v1/auth/users` | ADMIN | ADMIN |
| Roles | `/api/v1/auth/roles` | ADMIN | ADMIN |
| Categories | `/api/v1/categories` | ADMIN \| SELLER | ADMIN |
| Products | `/api/v1/products` | ADMIN \| SELLER | ADMIN |
| Shipping methods | `/api/v1/shipping-methods` | ADMIN \| SELLER | ADMIN |
| Clients | `/api/v1/clients` | ADMIN \| SELLER | ADMIN \| SELLER |
| Orders | `/api/v1/orders` | ADMIN \| SELLER | ADMIN \| SELLER |
| Dashboard | `/api/v1/dashboard` | ADMIN \| SELLER | — (solo GET) |

Dashboard (query `startDate` / `endDate`, calendario inclusive `America/Bogota`):

- `GET /kpis`, `/sales-over-time`, `/status-distribution`, `/top-products`, `/sales-by-category`, `/sales-by-city`

Paginación típica: `GET /paginated`. Órdenes: `PATCH /:id/cancel`. Clientes: `GET /:id/orders`. Productos: `GET /popular`.

## Arquitectura

```text
presentation/     HTTP: routes, controllers, composition (DI), request/, output/
application/      Use cases + input models + shared (cálculos, fixtures)
domain/           Entidades, XToDomain, constants, tests de use case
infrastructure/   auth, http, errors, ports, pagination, cache, sockets, config, utils, scripts
persistence/      Prisma, repositorios, include/, payload/, *-paginated.mapper.ts
```

Flujo de un request:

```text
routes (authenticate / authorize)
  → controller
    → {action}Request(req)          // presentation/request
    → useCase.execute(...)          // application
    → toXResponse(domain)           // presentation/output
    → res.json({ success: true, data })
```

El use case habla con un **port** (`I*Repository`). La implementación Prisma vive en persistence y **siempre** mapea con `XToDomain`. Los use cases no importan Prisma ni `presentation/`.

Paginación: `PaginationQuery` + criterios en application; `where`/`orderBy` de Prisma solo en `*-paginated.mapper.ts` junto al repositorio.

DI: `new Repository()` y use cases **solo** en `*.composition.ts`, nunca en routes.

## Estructura de carpetas (un recurso)

Ejemplo `clients` (CRUD + nested orders). Auth anida `auth/roles` y `auth/users`.

```text
src/
  presentation/clients/
    clients.routes.ts
    clients.controller.ts
    clients.composition.ts
    request/*.request.ts
    output/*.response.ts + *.mapper.ts
  application/clients/{create-client,get-clients-paginated,...}/
    *.usecase.ts
    *.model.ts          # input del use case, no payload de persistencia
    shared/testing/
  domain/clients/
    client.entity.ts
    client.constants.ts
    test/*.usecase.test.ts
  infrastructure/ports/clients/iclient.repository.ts
  persistence/
    prisma/models/...
    repositories/clients/
      client.repository.ts
      client-paginated.mapper.ts
      types/include/
      types/payload/    # solo si el use case enriquece el write
```

## Nombramiento

| Pieza | Convención |
|-------|------------|
| HTTP paths | Plural: `/api/v1/clients`, `/api/v1/shipping-methods` |
| Use case folder | Singular kebab: `create-client/`, `get-clients-paginated/` |
| Use case class | `CreateClientUseCase`, método `execute` |
| Input | `{use-case}/*.model.ts` (`CreateClientDTO` de input, no write Prisma) |
| Write enriquecido | `types/payload/{resource}.payload.ts` (`CreateOrderPayload`) — no llamarlo DTO HTTP |
| Port | `i{resource}.repository.ts` → `IClientRepository` |
| Repo | `{resource}.repository.ts` plano (Auth sí anida roles/users) |
| Dominio | `{resource}.entity.ts` + `XToDomain` (p. ej. `ClientToDomain`) |
| Constants | `domain/{bc}/{resource}.constants.ts` |
| Tests | `domain/{bc}/test/*.usecase.test.ts` (auth: `domain/auth/{roles\|users}/test/`) |
| Request builder | `{action}Request(req)` |
| Output | `toXResponse` + `{resource}.response.ts` |
| Include Prisma | `types/include/` — interno al repo, no sale del port |
| Import barrels | `@/infrastructure/auth`, `http`, `errors`, `ports`, `pagination`, `cache`, `config`, `utils` |

## Cómo clonar un módulo

| Patrón | Copiar de |
|--------|-----------|
| CRUD admin simple | `application/auth/roles/` + `presentation/auth/roles/` |
| Lectura role-gated vs write admin | `categories/` o `shipping-methods/` |
| Paginación | `users/`, `products/`, `clients/`, `shipping-methods/` |
| Create anidado + list paginado | `orders/` (+ `application/orders/shared/calculations/`) |
| Nested read + DTOs compartidos | `clients` (`/:id/orders`) + `presentation/orders/output/` |

Pasos: Prisma model → migrate → entidad + `XToDomain` → include → payload si aplica → port → repo → use cases + tests → output + request → composition/controller/routes → montar en `app.ts`.

## Forma de trabajar (límites)

- No Prisma client en `application/`
- Ports y use cases devuelven **entidades de dominio**, no includes de Prisma
- No construir `where` / `orderBy` Prisma en use cases
- No mapear DTOs HTTP dentro del use case
- No cables de DI en archivos de routes
- Cache: `createCacheService()` en composition; guardar dominio, no response HTTP
- Tests: mock del port; assert campos de dominio; importar el SUT desde `@/application/...`

## Auth HTTP

`authenticate` y `authorize(UserRoleName.…)` desde `@/infrastructure/auth`. Roles: `UserRoleName` en `domain/auth/roles/role.constants`.
