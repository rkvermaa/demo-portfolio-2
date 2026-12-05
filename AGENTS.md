# AGENTS.md

## What this repository is

The portfolio website for Demo-project. It is a Next.js app (App Router) written in TypeScript,
hosted on Vercel. Project data will live in a managed Postgres database. Database access goes
only through the Next.js server code, never from the browser (see ledger ADR-0001).

## Layout

- `app/` - the App Router: `layout.tsx` (root layout), `page.tsx` (home), `globals.css`.
- `public/` - static files served as they are.
- `next.config.ts`, `tsconfig.json`, `eslint.config.mjs` - tool config. Change them only with a reason.

## Install, build and check

- Install with the lockfile, frozen: `npm ci`. Never run `npm install` in a story; it can change `package-lock.json`.
- Lint: `npm run lint`
- Type check: `npx tsc --noEmit`
- Build: `npm run build`
- Dev server (local only): `npm run dev`

## Database

- Migrate: `npm run db:migrate` (applies new files in `db/migrations/`).
- Seed: `npm run db:seed` (adds the one seeded project).
- Both read `DATABASE_URL` from the shell. Node does not load `.env.local`
  by itself: export the variable first.
- Migrations are plain SQL in `db/migrations/`. Never edit a file that has run.
- Tests need `TEST_DATABASE_URL` in the shell: a separate, migrated and seeded
  test database. Without it the test run fails.
- Install exception: story S1 ran `npm install --save-exact pg @types/pg` once
  (approved 2026-12-05). `@types/pg` stays under dependencies, as decided
  2026-12-05. Every later step uses `npm ci`. Never run `npm install` in a story.

## Conventions

- TypeScript with `strict` on. Do not use `any` without a reason in a comment.
- Server-only code (database, secrets) must never be imported by a client component.
- Secrets go in Vercel's settings or a local `.env*` file. Never commit them. `.env*` is git-ignored.
- Schema changes to the database are made with migrations kept in the repository.

<!-- BEGIN:nextjs-agent-rules -->


## This is NOT the Next.js you know


This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.


This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.


<!-- END:nextjs-agent-rules -->


<!-- BEGIN:nextjs-agent-upgrade -->


## Next.js upgrade reminders


Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.


<!-- END:nextjs-agent-upgrade -->
