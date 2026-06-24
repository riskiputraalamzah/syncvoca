# SyncVoca Journey

Frontend foundation for SyncVoca Journey, a PWA-first vokasi-inklusi platform for career simulation, competency monitoring, digital portfolios, and industry validation.

## Stack

- React + TypeScript + Vite
- Tailwind CSS v4
- shadcn/ui-compatible component structure
- React Router
- TanStack Query
- TanStack Table
- Recharts
- React Hook Form + Zod
- lucide-react
- vite-plugin-pwa

## Scripts

```bash
pnpm install
pnpm dev
pnpm build
pnpm lint
```

## API Integration

Admin data-master and Logic Quest game sessions use `syncvoca-api` when the backend is running.

```bash
VITE_SYNCVOCA_API_BASE_URL="http://localhost:8080"
VITE_SYNCVOCA_DEMO_USER_ID="user-platform-admin"
VITE_SYNCVOCA_DEMO_STUDENT_USER_ID="user-student-nadia"
VITE_SYNCVOCA_DEMO_PORTFOLIO_USER_ID="user-dudi-techcorp"
```

If the API is unavailable, admin data-master, game sessions, and portfolio pages fall back to local demo storage so the MVP remains demoable.

## Current Scope

- App scaffold lives in this dedicated `syncvoca-journey` folder.
- PWA manifest and Vite setup are configured.
- React Query and React Router providers are wired.
- Design tokens follow `.agent/design.md`.
- Initial landing page and role portal are available.
- Dashboard route is role-based with mock auth state.
- UI primitives are placed under `src/components/ui`.
- Heavy dashboard dependencies are route-split away from the landing page.
- Admin data-master reads and creates records through `syncvoca-api` with a local fallback.
- Logic Quest saves game sessions through `syncvoca-api` with a local fallback.
- Portfolio, talent pool, and DUDI validation read DUDI-safe portfolio data through `syncvoca-api` with a local fallback.

## Routes

- `/` public SyncVoca Journey landing and product flow.
- `/portal` role selection and mock login flow.
- `/dashboard/:roleId` role dashboard for `siswa`, `guru`, `orang-tua`, `dudi`, and `admin`.
- `/dashboard` redirects to `/portal`.
- `/game/logic-quest` first career simulation MVP with local game session storage.
- `/portfolio/student-nadia` DUDI-safe student portfolio derived from game sessions.
- `/teacher-notes/student-nadia` structured internal teacher notes.
- `/validation/student-nadia` DUDI validation flow and Industry Validation Seal storage.
- `/history/student-nadia` searchable and filterable simulation history.
- `/talent-pool` DUDI-safe searchable talent pool table.
- `/jobs` DUDI inclusive job posting management with active/draft/closed status.
- `/parent/student-nadia` parent-safe progress summary, activity table, and home support plan.
- `/admin/data-master` admin management for users, schools, DUDI, games, and competency indicators.

## Next Sprint

Next sprint should add portfolio and teacher-note read/write endpoints, then replace demo auth headers with real Supabase Auth/JWT verification before public production use.
