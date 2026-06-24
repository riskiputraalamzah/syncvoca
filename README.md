# SyncVoca API

Backend foundation for SyncVoca Journey.

## Decisions

- Runtime: Node.js + TypeScript + Express.
- ORM: Prisma.
- Local development database: SQLite.
- Production database: Supabase PostgreSQL.
- Deployment target: Google Cloud Run.
- Data model: normalized RDBMS tables. Do not flatten sensitive student data into public portfolio/talent-pool tables.

## Local Setup

```bash
corepack pnpm install
Copy-Item .env.example .env
corepack pnpm db:generate:sqlite
corepack pnpm db:init:sqlite
corepack pnpm db:seed:sqlite
corepack pnpm dev
```

`db:init:sqlite` uses Prisma's schema diff SQL and `db execute`. It is the reliable local-dev path when `prisma db push` is blocked by the Prisma schema-engine on this Windows environment.

API health endpoints:

- `GET /healthz`
- `GET /readyz`
- `GET /api/v1/meta`
- `GET /api/v1/me`
- `GET /api/v1/game-sessions?studentProfileId=student-nadia`
- `POST /api/v1/game-sessions`
- `GET /api/v1/portfolios/student-nadia`
- `GET /api/v1/admin/master-summary`
- `GET /api/v1/admin/data-master`

Admin endpoints require demo auth:

```bash
x-syncvoca-user-id: user-platform-admin
```

Requests without a user header return `401`. Requests with a non-admin user return `403`.
This is an MVP auth skeleton for local/demo flow; replace it with Supabase Auth or JWT verification before public production use.

Game session endpoints use the same demo auth header. In the MVP contract:

- Siswa can create sessions for their own student profile.
- Guru/orang tua/admin can read sessions when their relation allows it.
- DUDI cannot read raw game sessions; use portfolio/talent-pool read models instead.

Portfolio endpoints return DUDI-safe read models only. They do not expose disability profiles, teacher notes, or family data.

Admin data-master mutation endpoints:

- `POST /api/v1/admin/users`
- `PATCH /api/v1/admin/users/:id`
- `DELETE /api/v1/admin/users/:id`
- `POST /api/v1/admin/schools`
- `PATCH /api/v1/admin/schools/:id`
- `DELETE /api/v1/admin/schools/:id`
- `POST /api/v1/admin/companies`
- `PATCH /api/v1/admin/companies/:id`
- `DELETE /api/v1/admin/companies/:id`
- `POST /api/v1/admin/games`
- `PATCH /api/v1/admin/games/:id`
- `DELETE /api/v1/admin/games/:id`
- `POST /api/v1/admin/indicators`
- `PATCH /api/v1/admin/indicators/:id`
- `DELETE /api/v1/admin/indicators/:id`

`DELETE` uses soft-archive by setting `status` to `archived`, not hard delete.

## Production Notes

For Cloud Run, set:

- `NODE_ENV=production`
- `PORT=8080`
- `DATABASE_PROVIDER=postgresql`
- `DATABASE_URL=<Supabase PostgreSQL connection string>`
- `CORS_ORIGIN=<frontend production origin>`
- `AUTH_MODE=demo`

`AUTH_MODE=demo` is not final production security. Keep admin routes behind trusted access until real token verification is added.

Before building a production image, use the PostgreSQL Prisma schema:

```bash
corepack pnpm db:generate:postgres
corepack pnpm build
```

The included Dockerfile already runs `db:generate:postgres` during image build.
