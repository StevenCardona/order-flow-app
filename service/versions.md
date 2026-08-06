# Service documentation versions

Newest first. Each entry records what changed in the docs and an API snapshot congruent with that version. Product/setup detail lives in [`README.md`](./README.md); coding conventions live in [`AGENTS.md`](./AGENTS.md).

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
