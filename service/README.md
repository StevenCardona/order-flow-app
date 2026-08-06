# Order Flow — Service

Backend API for **Order Flow**: authentication, product catalog, clients, orders, and shipping methods for admin and seller workflows.

Architecture and coding conventions for adding endpoints live in [`AGENTS.md`](./AGENTS.md). Doc history lives in [`versions.md`](./versions.md).

---

## Stack

| Area | Choice |
|------|--------|
| Runtime | Node.js, TypeScript (strict), path alias `@/` → `src/` |
| HTTP | Express 5 |
| ORM / DB | Prisma 7 + PostgreSQL (`@prisma/adapter-pg`) |
| Auth | JWT (`jsonwebtoken`) + bcrypt |
| Security | Helmet, CORS, express-rate-limit |
| Validation | Zod (available; use cases validate manually in places) |
| Tests | Jest + `@swc/jest` |
| Dev / build | `tsx` (watch), `tsc` + `tsc-alias` for production emit |

No Docker, ESLint, or Prettier config in this package today.

---

## Architecture

Clean Architecture light:

```text
presentation/     HTTP — routes, controllers, composition (DI)
application/      Use cases, DTOs, mappers, colocated tests
domain/           Entity interfaces (no Prisma)
infrastructure/   Middleware, errors, JWT/Hash/Token, pagination helpers, seed
persistence/      Prisma, includes, repository ports + implementations
```

Repository **ports** live under `persistence/types/interfaces/` (not under infrastructure).

### Request flow

```mermaid
flowchart LR
  HTTP["HTTP /api/v1/..."] --> Routes
  Routes --> Auth["authenticate / authorize"]
  Auth --> Controller
  Controller --> UseCase
  UseCase --> Port["IRepository"]
  Port --> Repo["Repository"]
  Repo --> Prisma
  UseCase --> Mapper
  Mapper --> JSON["success + data"]
  Controller -->|"next(err)"| ErrMW["errorHandler"]
```

---

## Current modules and routes

| Base path | Module | Access |
|-----------|--------|--------|
| `GET /health` | health | Public |
| `POST /api/v1/auth/login` | login | Public (login rate limit) |
| `/api/v1/auth/users` | users | ADMIN |
| `/api/v1/auth/roles` | roles | ADMIN |
| `/api/v1/categories` | categories | Read: ADMIN \| SELLER · Write: ADMIN |
| `/api/v1/products` | products | Read: ADMIN \| SELLER · Write: ADMIN · `GET /popular` top-N by order history (Redis-cached when available) |
| `/api/v1/clients` | clients | All: ADMIN \| SELLER |
| `/api/v1/orders` | orders | All: ADMIN \| SELLER · create with nested items; cancel via `PATCH /:id/cancel` |
| `/api/v1/shipping-methods` | shipping-methods | Read: ADMIN \| SELLER · Write: ADMIN |

### Routes by module

**Login** — `POST /`

**Users** — `GET /`, `GET /paginated`, `GET /:id`, `POST /`, `PATCH /:id`

**Roles** — `GET /`, `GET /:id`, `POST /`, `PATCH /:id`

**Categories** — `GET /`, `GET /:id`, `POST /`, `PATCH /:id`

**Products** — `GET /`, `GET /paginated`, `GET /popular`, `GET /:id`, `POST /`, `PATCH /:id`

**Clients** — `GET /`, `GET /paginated`, `GET /:id`, `GET /:id/orders`, `POST /`, `PATCH /:id`

**Orders** — `GET /`, `GET /paginated`, `GET /:id`, `POST /`, `PATCH /:id`, `PATCH /:id/cancel`

**Shipping methods** — `GET /`, `GET /paginated`, `GET /:id`, `POST /`, `PATCH /:id`

Example REST Client files: [`http/`](./http/) (`health`, `auth/login`, `auth/users`, `auth/roles`, `categories`, `products`, `clients`, `orders`, `shipping-methods`).

---

## Setup

### Environment

Create a `.env` in `service/` (not committed). There is no `.env.example` yet.

| Variable | Required | Default / notes |
|----------|----------|-----------------|
| `DATABASE_URL` | Yes | Runtime Prisma connection (pooler/app) |
| `DIRECT_URL` | Yes (Prisma CLI) | Migrations / generate via `prisma.config.ts` |
| `JWT_SECRET` | Yes | Signing key |
| `JWT_EXPIRES_IN` | No | `2d` |
| `PORT` | No | `5500` |
| `NODE_ENV` | No | `development` |
| `CORS_ORIGIN` | No | `http://localhost:5173` |
| `REDIS_URL` | No | e.g. `redis://127.0.0.1:6379`. When unset/unreachable, cache is disabled and the API still serves from DB |
| `REDIS_KEY_PREFIX` | No | `orderflow:` |
| `CACHE_DEFAULT_TTL_SECONDS` | No | `300` |
| `POPULAR_PRODUCTS_CACHE_TTL_SECONDS` | No | Falls back to `CACHE_DEFAULT_TTL_SECONDS` |
| `ORDER_TAX_PERCENT` | No | `19` — IVA applied to (subtotal − discount) |
| `ORDER_DISCOUNT_PERCENT` | No | `0` — store-wide percent off product subtotal |

### Commands

```bash
cd service
npm install                 # postinstall runs prisma generate
npx prisma migrate dev      # uses DIRECT_URL
npm run db:seed             # or: npx prisma db seed
npm run dev                 # http://localhost:5500
npm test
npm run typecheck
npm run build && npm start  # dist/ via tsc + tsc-alias
```

Seed loads Colombia demo data (roles, users, categories, products, clients, shipping methods, orders). Default passwords in the seed script: admin `webmaster`, seller `vendedor123`.

### Config notes

- **TypeScript:** `tsconfig.json` (dev/test); `tsconfig.build.json` excludes `*.test.ts` and `**/testing/**`.
- **Prisma:** schema under `src/persistence/prisma/`; CLI config in [`prisma.config.ts`](./prisma.config.ts).
- **Jest:** `jest.config.js` with SWC and `@/` mapper.

---

## API usage

1. `POST /api/v1/auth/login` with credentials → JWT.
2. Call protected routes with `Authorization: Bearer <token>`.
3. Success responses use `{ success: true, data: ... }`.
4. Errors use `{ success: false, message, code }` via the global `errorHandler`.

Rate limits: general API `100` req / 15 min on `/api/`; login `10` / 15 min.

---

## Dependencies

**Runtime (in use):** Express, Prisma client + pg adapter, bcrypt, cors, dotenv, helmet, express-rate-limit, jsonwebtoken, zod, ioredis (optional cache via `REDIS_URL`).

**Declared but not wired in `src/` yet:** `socket.io`, `pino` / `pino-http` (do not assume websockets or structured logging are active).

**Cache:** `src/infrastructure/cache/` — `ICacheService` + Redis/no-op. First consumer: `GET /api/v1/products/popular`.

**Dev:** TypeScript, tsx, tsc-alias, Prisma CLI, Jest, SWC, supertest, type packages.

---

## Related docs

- [`AGENTS.md`](./AGENTS.md) — how agents should structure new modules and endpoints
- [`versions.md`](./versions.md) — documentation version history and API snapshots

---

Last updated: 2026-08-06 — Steven Cardona
