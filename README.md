# 🔐 BankID Demo

A small, complete example of signing in with **Norwegian BankID** — the full OIDC round trip from a login button to an authenticated session, built on Next.js, Hono and Better Auth.

## 📖 Overview

A [Turborepo](https://turborepo.com) monorepo on [Bun](https://bun.com) workspaces. One app, one shared package, no build step between them.

| Workspace                    | What it is                                                                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| [`apps/web`](apps/web)       | `@bankid-demo/web` — the Next.js app: login page, authenticated page, and a Hono API carrying Better Auth and the mrpc router. |
| [`packages/ui`](packages/ui) | `@bankid-demo/ui` — the Tailwind v4 `@theme` tokens every surface styles against.                                              |

The BankID flow runs through [Criipto](https://criipto.com) as the OIDC provider. Asking for BankID specifically is a single `acr_values` parameter — `urn:grn:authn:no:bankid` — attached to the authorize request.

## 📁 Project Structure

```
bankid-demo/
├── apps/
│   └── web/                          # ▲ @bankid-demo/web — the Next.js app
│       └── src/
│           ├── app/                  #    route tree — every page.tsx is a re-export
│           │   ├── api/[[...route]]/ # 🔌 the only route handler: hands off to Hono
│           │   ├── success/          #    authenticated page + loading.tsx skeleton
│           │   └── error/            #    where a failed sign-in lands
│           ├── components/
│           │   ├── pages/            #    the real page components
│           │   └── ui/               #    Button, Skeleton
│           ├── data/                 # 🧩 mrpc — routers, context, both transports
│           │   └── routes/           #    session.router.ts
│           ├── features/auth/        # 🔑 sign-in / sign-out buttons
│           ├── lib/                  #    env.ts, auth.ts, seo.ts, auth-client.ts
│           ├── server/               # 🚦 the Hono app — mounts Better Auth and mrpc
│           └── styles/               #    globals.css
├── packages/
│   └── ui/src/tokens.css             # 🎨 Tailwind v4 @theme tokens
├── biome.json                        # 🧹 formatter + linter
├── turbo.json                        # ⚙️ task pipeline
├── tsconfig.base.json                # 📐 shared compiler options
└── bunfig.toml                       # 📦 text lockfile
```

Imports go through the `~/*` alias (`~/lib/env`), never a relative path that climbs. Biome fails the build on `../` and on any filename that isn't kebab-case.

## 🚀 Getting started

**Prerequisites**

- [Bun](https://bun.com) 1.2.16 or later — check with `bun --version`
- [Node.js](https://nodejs.org) 22 or later — `better-sqlite3` builds against it; check with `node --version`
- A [Criipto](https://criipto.com) tenant with a BankID-enabled application
- A BankID test user — generate one at [ra-preprod.bankidnorge.no](https://ra-preprod.bankidnorge.no/#/generate)

**1. Clone and install**

```shell
git clone https://github.com/MathiasCK/bankid-demo.git
cd bankid-demo
bun install
```

**2. Point Criipto at the callback**

In the Criipto dashboard, register this callback URL on your application:

```
https://localhost:3000/api/auth/callback/criipto
```

Better Auth derives that path from `BETTER_AUTH_URL` — there is no separate callback variable to keep in sync.

**3. Create `apps/web/.env`**

```shell
BETTER_AUTH_SECRET=generate-a-long-random-string
BETTER_AUTH_URL=https://localhost:3000
CRIIPTO_DOMAIN=https://your-tenant.criipto.id
CRIIPTO_CLIENT_ID=urn:my:application:identifier:1234
CRIIPTO_CLIENT_SECRET=your-client-secret
```

Every variable is declared and documented in [`apps/web/src/lib/env.ts`](apps/web/src/lib/env.ts) — that zod schema is the source of truth, which is why there is no `.env.example` to drift out of date. `DATABASE_PATH` is optional and defaults to `bankid-demo.sqlite`.

**4. Create the database tables**

```shell
bun --filter @bankid-demo/web db:migrate
```

**5. Run it**

```shell
bun run dev
```

The app is served over HTTPS at [https://localhost:3000](https://localhost:3000). TLS is not optional here — OIDC redirects and secure session cookies behave differently over plain HTTP, so `next dev --experimental-https` generates a local certificate on first run.

## 📖 Usage

- Open [https://localhost:3000](https://localhost:3000) and press **Logg inn**.
- You are redirected to Criipto, which asks for BankID because of the `acr_values` parameter.
- Complete the flow with your BankID test user.
- You land on `/success`, greeted by name, with a **Logg ut** button.

A failed or cancelled sign-in lands on `/error` with the provider's error code.

## 📸 Screenshots

The login page, and the authenticated page after a completed BankID flow.

![The authenticated page, greeting the signed-in user by name](https://github.com/MathiasCK/bankid-demo/assets/26365473/2aa19591-4602-424e-be26-fab99c0ed5bf)

## 🧰 Scripts

Run from the repo root:

| Command                                    | What it does                                                    |
| ------------------------------------------ | --------------------------------------------------------------- |
| `bun run dev`                              | Starts the app over HTTPS on port 3000.                         |
| `bun run build`                            | Production build of every workspace.                            |
| `bun run start`                            | Serves the production build.                                    |
| `bun run typecheck`                        | Generates route types, then `tsc --noEmit` across the monorepo. |
| `bun run lint`                             | Biome check — formatting and lint rules.                        |
| `bun run format`                           | Biome check with `--write`.                                     |
| `bun --filter @bankid-demo/web db:migrate` | Creates or updates the Better Auth tables.                      |

## 🛠️ Stack

**Framework**

- [Next.js 16](https://nextjs.org) — App Router, server components by default. A page renders on the server unless interactivity forces otherwise.
- [React 19](https://react.dev)

**API**

- [Hono](https://hono.dev) — mounted inside Next at `app/api/[[...route]]/route.ts` via `hono/vercel`. One app carries both the auth routes and the rpc routes.
- [`@mrpc/core`](https://www.npmjs.com/package/@mrpc/core) — typed procedures. The in-process caller and the HTTP client are both annotated `RouterClient<AppRouter>`, so the two transports cannot drift.

**Auth**

- [Better Auth](https://better-auth.com) with the `genericOAuth` plugin — Criipto as a discovery-based OIDC provider, PKCE on by default.
- [SQLite](https://sqlite.org) via `better-sqlite3` — users, sessions and accounts.

**UI**

- [Tailwind CSS v4](https://tailwindcss.com) — CSS-first, tokens in a `@theme` block, no `tailwind.config.ts`.
- [TanStack Query](https://tanstack.com/query) — the two sign-in/sign-out mutations and their pending states.

**Tooling**

- [Bun](https://bun.com) · [Turborepo](https://turborepo.com) · [Biome](https://biomejs.dev) · [zod](https://zod.dev) · [`@t3-oss/env-core`](https://env.t3.gg)

## 🔒 Notes on the auth flow

- **The national ID number is never stored.** Criipto returns `socialno` alongside the user's name. Only `sub` and `name` are read, zod-parsed, and persisted — a demo has no business keeping a Norwegian personal number in its database.
- **Better Auth requires an email**, and BankID does not supply one. A stable synthetic address is derived from `sub` on the `.invalid` TLD ([RFC 2606](https://www.rfc-editor.org/rfc/rfc2606)), which is guaranteed never to resolve.
- **A wrong `CRIIPTO_DOMAIN` fails quietly.** Discovery runs at startup; if it fails, Better Auth logs `Provider skipped` and keeps running, and sign-in then 404s. Check the server log first if the login button does nothing.

## 🤝 Contributing

Issues and pull requests are welcome.
