# ▲ @bankid-demo/web

The Next.js app — three pages, and a Hono API that carries Better Auth and the mrpc router. See the [root README](../../README.md) for setup.

## 📁 Structure

```
src/
├── app/                          # route tree — page.tsx files are re-exports, nothing else
│   ├── api/[[...route]]/route.ts # 🔌 the only route handler; four lines, hands off to Hono
│   ├── page.tsx                  #    → LoginPage
│   ├── success/
│   │   ├── page.tsx              #    → SuccessPage
│   │   └── loading.tsx           #    → SuccessPageSkeleton
│   ├── error/page.tsx            #    → ErrorPage
│   ├── layout.tsx                #    LayoutProps<"/">
│   ├── providers.tsx             #    TanStack Query
│   ├── sitemap.ts  robots.ts     # 🔎 both fed by lib/seo.ts
├── components/
│   ├── pages/                    #    the real page components live here
│   └── ui/                       #    Button, Skeleton
├── data/                         # 🧩 mrpc
│   ├── index.ts                  #    Context, requireSession, authedProcedure
│   ├── routes/                   #    appRouter + session.router.ts
│   ├── rpc.client.ts             #    browser transport
│   └── rpc.server.ts             #    in-process caller for server components
├── features/auth/                # 🔑 sign-in / sign-out buttons ("use client")
├── lib/
│   ├── env.ts                    # 🔐 the only file that reads process.env
│   ├── auth.ts                   #    Better Auth + Criipto
│   ├── auth-client.ts            #    Better Auth React client
│   └── seo.ts                    #    metadata, sitemap, robots
├── server/index.ts               # 🚦 the Hono app
└── styles/globals.css
```

## 🧰 Scripts

| Command              | What it does                                         |
| -------------------- | ---------------------------------------------------- |
| `bun run dev`        | `next dev --experimental-https` on port 3000.        |
| `bun run build`      | Production build.                                    |
| `bun run start`      | Serves the production build.                         |
| `bun run typecheck`  | `next typegen`, then `tsc --noEmit`.                 |
| `bun run db:migrate` | Creates or updates the Better Auth tables in SQLite. |

## 🔐 Environment

Declared in [`src/lib/env.ts`](src/lib/env.ts), which is the only place `process.env` is read. Each variable carries a `.describe()`, so the schema documents itself and there is no `.env.example` to fall out of sync.

| Variable                | Required | Purpose                                                                 |
| ----------------------- | -------- | ----------------------------------------------------------------------- |
| `BETTER_AUTH_SECRET`    | yes      | Signs session cookies and encrypts OAuth state. At least 32 characters. |
| `BETTER_AUTH_URL`       | yes      | Public origin. The Criipto callback is derived from it.                 |
| `CRIIPTO_DOMAIN`        | yes      | Criipto tenant origin, e.g. `https://acme-test.criipto.id`.             |
| `CRIIPTO_CLIENT_ID`     | yes      | Client ID of the Criipto application.                                   |
| `CRIIPTO_CLIENT_SECRET` | yes      | Client secret of the Criipto application.                               |
| `DATABASE_PATH`         | no       | SQLite file. Defaults to `bankid-demo.sqlite`.                          |

Set `SKIP_ENV_VALIDATION=true` to build without them — useful in CI, never at runtime.

Every variable is also listed in [`turbo.json`](../../turbo.json) under `build`, `dev` and `start`. Leave one out and Turbo will happily serve a cached build that was made without it.

## 🧩 Working in here

**Pages.** A `page.tsx` is a re-export and nothing else. The component lives in `components/pages/`, named after its file — `success-page.tsx` exports `SuccessPage`.

**Data.** Import the rpc client through the `#rpc` subpath, never from `data/rpc.client` or `data/rpc.server` directly:

```ts
import { rpc } from "#rpc";
```

`package.json` resolves it to the in-process caller inside server components and to the HTTP client in the browser, so a call site cannot pick the wrong transport.

**Guards.** `requireSession` is the single definition of "authenticated". `authedProcedure` calls it as middleware to reject early, and handlers call it again to narrow `Session | null` down to `Session` — mrpc middleware cannot transform the context type, so this is how the handler gets a non-null session without a cast.

**Fallible boundaries** get `tryCatch` from `@mckio/utils`, which always returns a promise — `await` it even around synchronous code.

```ts
const [me, error] = await tryCatch(rpc.session.me());
```

## ⚠️ Traps

- **Redirecting inside a Suspense boundary cannot set the HTTP status.** The stream has already started, so the document comes back `200` and only the RSC request sees the `307`. `SuccessPage` therefore runs its auth gate _before_ the boundary, and suspends only on the data fetch.
- **`PageProps` and `LayoutProps` are generated, not imported.** They come from `.next/types`, which is why `typecheck` runs `next typegen` first — otherwise a fresh clone fails with `Cannot find name 'LayoutProps'`. Add a route and the types follow; rename a folder and it surfaces as a type error.
- **`better-sqlite3` is a native module** and is listed in `serverExternalPackages` in [`next.config.ts`](next.config.ts). Without that, the bundler tries to trace it and the build breaks.
- **`AGENTS.md` is generated by `next dev`** and committed on purpose — it is rewritten on every run, so tracking it is what keeps `git status` clean.
