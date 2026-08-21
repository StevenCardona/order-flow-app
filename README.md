# Order Flow App
<img width="1901" height="962" alt="Screenshot 2026-08-15 115335" src="https://github.com/user-attachments/assets/19fb0e85-c3bd-4ed2-8848-0ffd0e4f3f0d" />
<img width="1915" height="912" alt="Screenshot 2026-08-15 115904" src="https://github.com/user-attachments/assets/4f78f71b-97a2-4636-a893-83097cbee4c6" />

## Stack Tecnológico

### Backend
- **Node.js** + **TypeScript** — runtime y tipado
- **Express** — framework HTTP
- **PostgreSQL** + **Prisma** — base de datos y ORM
- **Redis** (`ioredis`) — caché de catálogo (cache-aside) e idempotencia
- **Socket.IO** — eventos en tiempo real (sin colas de trabajos)
- **JSON Web Tokens** (`jsonwebtoken`) + **bcrypt** — autenticación y hash de contraseñas
- **Zod** — validación de datos
- **Helmet**, **CORS**, **express-rate-limit** — seguridad
- **Pino** — logging estructurado
- **Jest** + **Supertest** — testing
- **Docker** + **Docker Compose** — contenedores
- **GitHub Actions** — CI

### Frontend
- **React 19** + **TypeScript**, **Vite** — librería UI y bundler
- **Tailwind CSS v4** + **shadcn/ui** (Radix, `class-variance-authority`, `clsx`, `tailwind-merge`) — estilos y componentes
- **React Router** — enrutamiento
- **React Hook Form** + **Zod** — formularios y validación
- **TanStack React Query** — estado de servidor y caché
- **Zustand** — estado de UI
- **Axios** — cliente HTTP
- **nuqs** — estado de filtros sincronizado con la URL
- **Sonner** — notificaciones (toasts)
- **lucide-react** — iconos
- **date-fns** — manejo de fechas
- **i18next** / **react-i18next** — internacionalización (ES/EN)
- **Socket.IO Client** — eventos en tiempo real
- **Vitest** + **Testing Library** + **MSW** — testing

Monorepo de una aplicación de **flujo de pedidos**: catálogo, clientes, órdenes, métodos de envío, autenticación y dashboard analítico.

Consta de una SPA (`web`) y una API REST (`service`). Cada carpeta es un proyecto independiente (su propio `package.json`).

## Proyectos

| Carpeta | Qué es | Detalle |
|---------|--------|---------|
| [`web/`](./web/) | Frontend (SPA) | React 19 + Vite + TypeScript. Administración: login, dashboard, órdenes, clientes, catálogo y settings (usuarios/roles). |
| [`service/`](./service/) | Backend (API) | Express 5 + Prisma 7. Clean Architecture light: presentation / application / domain / persistence + infrastructure. |

Lee el README de cada proyecto para arquitectura, nombramiento y forma de trabajar:

- [web/README.md](./web/README.md)
- [service/README.md](./service/README.md)

Qué incluye esta versión del producto: [versions.md](./versions.md).

## Arranque rápido

Necesitas Node.js, PostgreSQL y (opcional) Redis.

### 1. API (`service`)

```bash
cd service
npm install
```

Crea un `.env` en `service/` con al menos:

- `DATABASE_URL` — conexión PostgreSQL
- `JWT_SECRET` — secreto para firmar JWT
- `CORS_ORIGIN` — origen del frontend (por defecto `http://localhost:5173`)
- `PORT` — opcional, por defecto `5500`
- `REDIS_URL` — opcional; si no está, el cache es no-op

Luego:

```bash
npx prisma migrate dev
npm run db:seed
npm run dev
```

Health check: `GET http://localhost:5500/health`.

### 2. Web (`web`)

```bash
cd web
npm install
```

Define `VITE_API_URL` (URL base del service, p. ej. `http://localhost:5500`).

```bash
npm run dev
```

Vite suele servir en `http://localhost:5173`.

## Roles

- **ADMIN** — catálogo, usuarios, roles, y el resto de lecturas/escrituras de negocio.
- **SELLER** — clientes, órdenes, dashboard y lecturas de catálogo; no administra users/roles ni escribe catálogo.

## Autor

Steven Cardona
