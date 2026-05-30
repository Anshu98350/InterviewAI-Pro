# InterviewAI Pro

Production-ready AI interview preparation platform.

## Tech stack
- Frontend: Next.js 15 (App Router), TypeScript, Tailwind, shadcn/ui, Framer Motion, React Hook Form, Zod
- Backend: Express.js, TypeScript
- DB: PostgreSQL, Prisma ORM
- Auth: Clerk (default)
- AI: OpenAI GPT (default)
- Storage: Cloudinary
- Payments: Stripe

## Monorepo structure
- `apps/web` - Next.js app
- `apps/api` - Express API
- `prisma` - Prisma schema/migrations

## Quick start
1. Copy `.env.example` to `.env` for root/apps as needed
2. Start Postgres
3. Run Prisma migrations
4. Run backend then frontend

