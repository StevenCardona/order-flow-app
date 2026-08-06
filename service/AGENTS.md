# Service architecture conventions

Clean Architecture light for Express + Prisma. Clone the **Roles** slice when adding a new resource.

## Layers

```text
presentation/   HTTP (routes, controllers, composition)
application/    Use cases, DTOs, mappers
domain/         Entity interfaces (singular types)
infrastructure/ Ports (repo interfaces), middleware, shared services/errors
persistence/    Prisma client, includes/payloads, repository implementations
```

## Naming and paths

| Layer | Path pattern | Notes |
|-------|--------------|-------|
| Domain | `domain/{bc}/{resource}.entity.ts` | Singular type: `Role`, `User`, `Order` |
| Use case | `application/{bc}/{resource}/{use-case}/` | e.g. `create-role/create-role.usecase.ts` |
| Port | `infrastructure/repositories/{bc}/{resource}.repository.ts` | Export `IRoleRepository` |
| Repo impl | `persistence/repositories/{bc}/{resource}.repository.ts` | Class `RoleRepository` |
| Prisma includes | `persistence/{bc}/{resource}/` | e.g. `role.include.ts` → `RoleWithAudit` |
| HTTP | `presentation/{bc}/{resource-plural}/` | `roles.controller.ts`, `roles.routes.ts`, `roles.composition.ts` |
| Tests | `*.usecase.test.ts` next to the use case | Helpers in `shared/testing/` |

- Prefer **singular kebab-case** for resources and use-case folders.
- HTTP routes stay **plural** under auth (`/api/v1/auth/roles`, `/api/v1/auth/users`).
- Do not put Prisma imports in `application/` except via shared types that already live in `persistence/`.
- Wire `new Repository()` + use cases in `*.composition.ts`, not in routes.

## New resource checklist

1. Domain entity (`domain/.../{resource}.entity.ts`)
2. Prisma model (if needed) + include helpers under `persistence/`
3. `I{Resource}Repository` + `{Resource}Repository`
4. Use cases under `application/.../{resource}/`
5. Controller + composition + routes under `presentation/`
6. Colocated unit tests with mocked repository
7. Optional: `http/.../*.rest` client file

Reference implementation: `application/auth/roles/` + `presentation/auth/roles/`.
