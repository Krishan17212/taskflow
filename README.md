# Taskflow

A kanban board for your own tasks. Sign in, add tasks and drag them between **Yet to start**, **In progress**, **Pending** and **Completed**. Change the status from the details panel and the card moves on the board too.

Everything runs inside Next.js (server actions talk to the database), so it deploys to Vercel as one app with no separate backend.

## Stack

- Next.js 16 (App Router) + TypeScript
- Clerk for login
- Neon Postgres + Prisma 7
- shadcn/ui + Tailwind CSS 4, soft (neumorphic) light and dark theme
- dnd-kit for drag and drop, Motion for animations

## Getting started

```bash
npm install
cp .env.example .env   # then fill in the values
npm run db:migrate     # creates the tables in Neon
npm run dev
```

Open http://localhost:3000. You'll land on the sign in page.

## Env variables

| Name | Where to get it |
| --- | --- |
| `DATABASE_URL` | Neon dashboard → Connect → pooled connection string |
| `DIRECT_URL` | Same place, with "Connection pooling" turned off (used by migrations) |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk dashboard → API keys |
| `CLERK_SECRET_KEY` | Clerk dashboard → API keys |

The sign in / sign up urls and redirects are already set in `.env.example`.

## Scripts

- `npm run dev` start the dev server
- `npm run build` production build
- `npm run lint` eslint
- `npm run typecheck` tsc without emitting
- `npm test` vitest
- `npm run db:migrate` create and apply a migration (local)
- `npm run db:deploy` apply migrations (production)
- `npm run db:studio` open Prisma Studio

## Deploy on Vercel

1. Push the repo to GitHub and import it in Vercel.
2. Add the same env variables in the Vercel project settings.
3. Deploy. `postinstall` runs `prisma generate`, so the client is built on Vercel.

## Folder structure

```
prisma/              schema and migrations
src/proxy.ts         protects /board with Clerk
src/app/             sign-in, sign-up and board routes
src/components/      board, auth, layout and shadcn ui components
src/lib/actions.ts   server actions (create, update, move, delete, checklist)
```
