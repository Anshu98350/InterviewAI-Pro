# InterviewAI Pro — Implementation Checklist

## Phase 1: Repo scaffold
- [ ] Create monorepo root with `apps/web` (Next.js 15) and `apps/api` (Express TS)
- [ ] Add shared tooling configs (tsconfig/eslint/prettier) if needed
- [ ] Add `.env.example` templates

## Phase 2: Database
- [ ] Create `prisma/schema.prisma` with all required models
- [ ] Add Prisma migration + client generation

## Phase 3: Backend foundation
- [ ] Implement Express server bootstrap + middleware (validation, error handling, rate limiting)
- [ ] Add auth middleware (Clerk or NextAuth—chosen default)
- [ ] Add AI service adapters (OpenAI/Gemini—chosen default)
- [ ] Add routes: resume analyzer, interview generator, mock interview, evaluation, analytics, admin, stripe

## Phase 4: Frontend foundation
- [ ] Setup Next.js 15 App Router + Tailwind + shadcn
- [ ] Implement auth pages/integration (chosen default)
- [ ] Add protected routes + layout + theme (dark/light)
- [ ] Implement dashboard, resume analyzer, interview generator shell, analytics shell

## Phase 5: Stripe subscriptions
- [ ] Implement checkout + webhook + customer portal endpoints
- [ ] Enforce plan limits (free vs premium)

## Phase 6: Voice + Coding modules
- [ ] Voice interview UI + STT/TTS integration
- [ ] Coding interview UI + sandbox strategy (initial safe stub; production sandbox later)

## Phase 7: Admin panel
- [ ] Admin API endpoints + UI routes

## Phase 8: Quality + Deployment
- [ ] Add basic tests/smoke scripts
- [ ] Add deployment docs and env var mapping for Vercel/Render/Railway
- [ ] Run end-to-end smoke flow

