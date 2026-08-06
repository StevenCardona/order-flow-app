# Service — Guía de módulos y helpers

Clean Architecture light con Express + Prisma. Clona el slice de **Roles** cuando agregues un recurso nuevo.

Referencia viva: `src/application/auth/roles/` + `src/presentation/auth/roles/`.

---

## Arquitectura

```text
presentation/    HTTP (routes, controllers, composition)
application/     Use cases, DTOs, mappers
domain/          Entity interfaces (tipos singulares)
infrastructure/  Middleware, errores, servicios compartidos
persistence/     Prisma, includes, puertos e implementaciones de repositorio
```

### Flujo de una request

```mermaid
flowchart LR
  HTTP["HTTP /api/v1/resource"] --> Routes
  Routes --> Auth["authenticate"]
  Auth --> Controller
  Controller --> UseCase
  UseCase --> Port["IRepository"]
  Port --> Repo["Repository"]
  Repo --> Prisma
  UseCase --> Mapper
  Mapper --> JSON["success + data"]
  Controller -->|"next(err)"| ErrMW["errorHandler"]
```

### Convenciones de naming

| Concern | Convención | Ejemplo Roles |
|---------|------------|---------------|
| Modelo Prisma / entidad / repo | **Singular** | `Role`, `role.entity.ts`, `RoleRepository` |
| Tabla en BD | **Plural** | `@@map("roles")` |
| Carpetas application / presentation | **Plural** | `application/auth/roles/` |
| Use-case folders | **Singular kebab** | `create-role/`, `get-role-by-id/` |
| Ruta HTTP | **Plural bajo auth** | `/api/v1/auth/roles` |
| Puerto | `I{Resource}Repository` | `IRoleRepository` |

- No importes el client de Prisma dentro de `application/` (solo tipos vía includes en `persistence/`).
- El wiring (`new Repository()` + use cases) vive **solo** en `*.composition.ts`, no en las routes.

---

## Paso a paso: crear un módulo

Sustituye `{bc}` (bounded context, p. ej. `auth`), `{resource}` (singular) y `{plural}` (plural HTTP). Usa Roles como plantilla.

### 1. Modelo Prisma

**Archivo:** `src/persistence/prisma/models/{bc}/{Resource}.prisma`

```prisma
model Product {
  id        String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  name      String   @db.VarChar(100)
  createdAt DateTime @default(now()) @map("created_at") @db.Timestamptz(6)
  // ...

  @@map("products")
}
```

Luego migra y regenera el client:

```bash
npx prisma migrate dev --name add_products
npx prisma generate
```

### 2. Entidad de dominio

**Archivo:** `src/domain/{bc}/{resource}.entity.ts`

Interface TypeScript **sin** imports de Prisma. Representa el shape de negocio.

```ts
export interface Role {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
  // ...
}
```

### 3. Include + payload tipado

**Archivo:** `src/persistence/{bc}/{plural}/{resource}.include.ts`

Define el `include` de Prisma, el orden por defecto y el tipo payload (`WithAudit`).

```ts
export const roleInclude = {
  createdByUser: { select: { username: true } },
  updatedByUser: { select: { username: true } },
} satisfies Prisma.RoleInclude;

export type RoleWithAudit = Prisma.RoleGetPayload<{
  include: typeof roleInclude;
}>;
```

El repositorio siempre trabaja con este shape; el mapper lo convierte a DTO de respuesta.

### 4. Puerto (interfaz del repositorio)

**Archivo:** `src/persistence/types/interfaces/{bc}/i{resource}.repository.ts`

```ts
export interface IRoleRepository {
  create(data: CreateRoleDTO): Promise<RoleWithAudit>;
  update(id: string, data: UpdateRoleDTO): Promise<RoleWithAudit>;
  getById(id: string): Promise<RoleWithAudit | null>;
  getByName(name: string): Promise<RoleWithAudit | null>;
  getAll(activeOnly?: boolean): Promise<RoleWithAudit[]>;
}
```

Los use cases dependen del **puerto**, no de la implementación Prisma. Así los tests mockean el repo sin DB.

### 5. Implementación del repositorio

**Archivo:** `src/persistence/repositories/{bc}/{resource}.repository.ts`

```ts
export class RoleRepository implements IRoleRepository {
  async create(data: CreateRoleDTO): Promise<RoleWithAudit> {
    return prisma.role.create({
      data: { ...data, createdAt: new Date() },
      include: roleInclude,
    });
  }
  // getById, update, getAll...
}
```

### 6. Capa application (use cases)

**Estructura:**

```text
application/{bc}/{plural}/
├── create-{resource}/
│   ├── create-{resource}.model.ts      # DTO de entrada (si aplica)
│   ├── create-{resource}.usecase.ts
│   └── create-{resource}.usecase.test.ts
├── get-{resource}-by-id/
├── get-{resource}-list/
├── update-{resource}/
└── shared/
    ├── {resource}.response.ts          # DTO de salida HTTP
    ├── {resource}.mapper.ts            # WithAudit → ResponseDTO
    └── testing/{resource}.test-helpers.ts
```

**Use case típico:** reglas de negocio → repo → mapper. Errores con `AppError`.

```ts
export class CreateRoleUseCase {
  constructor(private readonly repository: IRoleRepository) {}

  async execute(data: CreateRoleDTO): Promise<RoleResponseDTO> {
    const existing = await this.repository.getByName(data.name);
    if (existing) {
      throw new ConflictError(`Role with name ${data.name} already exists.`);
    }
    const role = await this.repository.create(data);
    return toRoleResponse(role);
  }
}
```

### 7. Presentation (composition → controller → routes)

**Composition** — wiring manual de DI:

`src/presentation/{bc}/{plural}/{plural}.composition.ts`

```ts
const roleRepository = new RoleRepository();
const createRoleUseCase = new CreateRoleUseCase(roleRepository);
// ...
export const rolesController = new RoleController(/* use cases */);
```

**Controller** — lee `req`, llama `execute`, responde o pasa el error:

```ts
createRole = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await this.createRoleUseCase.execute({
      name: req.body.name,
      description: req.body.description ?? null,
      createdBy: req.user?.sub ?? null,
    });
    return res.status(201).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};
```

**Routes** — rutas relativas + middleware de auth:

```ts
router.get('/', authenticate, rolesController.getRolesList);
router.get('/:id', authenticate, rolesController.getRoleById);
router.post('/', authenticate, rolesController.createRole);
router.patch('/:id', authenticate, rolesController.updateRole);
```

### 8. Montar en `app.ts`

```ts
app.use('/api/v1/auth/roles', rolesRoutes);

// Siempre al final:
app.use(errorHandler);
```

URL final: `POST /api/v1/auth/roles`, `GET /api/v1/auth/roles/:id`, etc.

### 9. (Opcional) Cliente REST

**Archivo:** `http/{bc}/{plural}/{plural}.rest` — ejemplos para VS Code / JetBrains REST Client.

---

## Helpers funcionales

### AppError y subclases

**Archivo:** `src/infrastructure/errors/app-errors.ts`

| Clase | Status | Code | Cuándo usarla |
|-------|--------|------|---------------|
| `AppError` | 400 | opcional | Error genérico controlado |
| `UnauthorizedError` | 401 | `UNAUTHORIZED` | Token ausente/inválido, credenciales |
| `PasswordError` | 401 | `PASSWORD` | Contraseña incorrecta |
| `ForbiddenError` | 403 | `FORBIDDEN` | Autenticado pero sin permiso / regla de negocio |
| `NotFoundError` | 404 | `NOT_FOUND` | Recurso inexistente |
| `ConflictError` | 409 | `CONFLICT` | Duplicados (nombre único, etc.) |

**Cómo usarlos:** lanza en use cases (o middleware). El controller hace `next(error)` y `errorHandler` responde:

```json
{ "success": false, "message": "...", "code": "NOT_FOUND" }
```

No reformatees errores en el controller.

```ts
if (!role) throw new NotFoundError(`Role with id ${id} not found.`);
if (role.isSystemRole) throw new ForbiddenError('System roles cannot be modified.');
```

---

### Middlewares

#### `authenticate`

**Archivo:** `src/infrastructure/middleware/authenticate.middleware.ts`

- Exige header `Authorization: Bearer <jwt>`.
- Verifica el token con `JwtService.verify`.
- Asigna el payload a `req.user` (`JwtPayload`).
- Si falla → `UnauthorizedError`.

**Uso:** en cada ruta protegida:

```ts
router.post('/', authenticate, rolesController.createRole);
```

En el controller, el actor es `req.user?.sub` (id del usuario).

#### `errorHandler`

**Archivo:** `src/infrastructure/middleware/error-handler.middleware.ts`

- Debe ir **al final** de `app.ts`, después de todas las rutas.
- Si el error es `AppError` → responde con su `statusCode`, `message` y `code`.
- Cualquier otro error → log + `500 Internal Server Error` (sin filtrar detalles al cliente).

**Contrato de éxito** (controllers):

```json
{ "success": true, "data": { ... } }
```

---

### Servicios de infrastructure

#### `JwtService`

**Archivo:** `src/infrastructure/services/jwt.service.ts`

- `JwtService.sign(payload)` — emitir token (login / registro).
- `JwtService.verify(token)` — usado por `authenticate`.

Payload tipado en `src/infrastructure/config/jwt-payload.config.ts`:

```ts
type JwtPayload = {
  sub: string;      // user id
  email: string;
  username: string;
  role: string;
};
```

`src/express.d.ts` extiende `Request` con `user?: JwtPayload` para tipado en controllers.

#### `HashService`

**Archivo:** `src/infrastructure/services/hash.service.ts`

Bcrypt (12 rounds). Para passwords:

```ts
const hash = await HashService.hash(plainPassword);
const ok = await HashService.compare(plainPassword, hash);
```

#### `TokenService`

**Archivo:** `src/infrastructure/services/token.service.ts`

Tokens de un solo uso (verify email, reset password):

```ts
const raw = TokenService.generateRawToken(); // se envía al usuario
const hashed = TokenService.hashToken(raw);  // se guarda en BD
```

Nunca guardes el token crudo en la base de datos.

---

### Patrones compartidos por recurso

Clona estos al crear un módulo nuevo (ver Roles).

#### Include (`persistence`)

Centraliza el `include` de Prisma y el tipo `WithAudit`. El repo lo reutiliza en create/find/update para devolver siempre el mismo shape (p. ej. usernames de auditoría).

#### Response DTO + mapper (`application/.../shared/`)

- `{resource}.response.ts` — contrato HTTP saliente (`createdByName`, sin objetos anidados de Prisma).
- `{resource}.mapper.ts` — `toRoleResponse(role: RoleWithAudit): RoleResponseDTO`.

```ts
return roles.map(toRoleResponse);
```

Separa persistencia de API: puedes cambiar Prisma sin romper el contrato del endpoint.

#### Test helpers (`shared/testing/`)

- `makeRoleWithAudit({ id, name, ... })` — fixture con defaults.
- `createRoleRepositoryMock(overrides)` — mock completo de `IRoleRepository`.

```ts
const repository = createRoleRepositoryMock({
  getByName: jest.fn().mockResolvedValue(null),
  create: jest.fn().mockResolvedValue(created),
});
const useCase = new CreateRoleUseCase(repository);
```

Tests colocados junto al use case: `*.usecase.test.ts`.

---

## Checklist nuevo recurso

1. [ ] Modelo Prisma + migrate/generate
2. [ ] Entidad de dominio `domain/{bc}/{resource}.entity.ts`
3. [ ] Include + tipo payload en `persistence/{bc}/{plural}/`
4. [ ] `I{Resource}Repository` + `{Resource}Repository`
5. [ ] Use cases + DTOs + mapper + response en `application/`
6. [ ] Tests unitarios con mock del puerto
7. [ ] Controller + composition + routes en `presentation/`
8. [ ] `app.use('/api/v1/{plural}', …Routes)` en `app.ts`
9. [ ] (Opcional) `http/.../*.rest`

---

## Estructura de referencia (Roles)

```text
src/
├── domain/auth/role.entity.ts
├── application/auth/roles/
│   ├── create-role/
│   ├── get-role-by-id/
│   ├── get-role-list/
│   ├── update-role/
│   └── shared/          # response, mapper, testing/
├── persistence/
│   ├── prisma/models/auth/Role.prisma
│   ├── auth/roles/role.include.ts
│   ├── types/interfaces/auth/irole.repository.ts
│   └── repositories/auth/role.repository.ts
├── presentation/auth/roles/
│   ├── roles.composition.ts
│   ├── roles.controller.ts
│   └── roles.routes.ts
└── infrastructure/
    ├── errors/app-errors.ts
    ├── middleware/authenticate.middleware.ts
    ├── middleware/error-handler.middleware.ts
    └── services/        # jwt, hash, token
```
