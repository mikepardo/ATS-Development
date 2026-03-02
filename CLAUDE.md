# CLAUDE.md — TalentFlow ATS Development Guide

This file is the primary reference for AI assistants (Claude and others) working on this repository. Read it in full before making any changes.

---

## Project Overview

**TalentFlow** is a multi-tenant, AI-powered Applicant Tracking System (ATS) for small-to-medium businesses. It is a Next.js 14+ full-stack application built with the App Router, Prisma/PostgreSQL, and OpenAI GPT-4 integration.

- **App name**: TalentFlow (`talentflow-ats` in `package.json`)
- **License**: MIT (Mike Pardo, 2025)
- **Primary development branch**: `claude/build-ats-application-01UNyFyMm4Xrrkphxv1toDAk`

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS 3.4+ + shadcn/ui + Radix UI |
| State | Zustand + TanStack Query v5 |
| Forms | React Hook Form + Zod |
| ORM | Prisma 5.x |
| Database | PostgreSQL 15+ |
| Auth | NextAuth.js v5 (beta) — Credentials provider |
| AI | OpenAI SDK v4 — GPT-4 Turbo |
| Email | Resend |
| Background jobs | BullMQ + Redis (ioredis) |
| File parsing | mammoth (DOCX), pdf-parse (PDF) |
| Charts | Recharts |
| Drag-and-drop | @dnd-kit |
| Rich text | TipTap |
| PDF generation | @react-pdf/renderer |
| DOCX generation | docx |

---

## Directory Structure

```
ATS-Development/
├── app/                          # Next.js App Router
│   ├── (auth)/
│   │   └── login/page.tsx        # Login page
│   ├── (dashboard)/              # All protected dashboard pages
│   │   ├── layout.tsx            # Dashboard shell (nav header + auth guard)
│   │   ├── page.tsx              # Dashboard home
│   │   ├── jobs/
│   │   │   ├── page.tsx          # Job listing (all jobs + templates)
│   │   │   └── new/page.tsx      # Job creation wizard (AI / Template / Scratch)
│   │   ├── positions/page.tsx    # Kanban board for open positions
│   │   ├── candidates/
│   │   │   ├── page.tsx          # Candidate list
│   │   │   └── [id]/page.tsx     # Candidate detail + resume + AI analysis
│   │   ├── interviews/page.tsx   # Interview scheduling
│   │   └── analytics/page.tsx    # Analytics dashboards
│   ├── api/                      # All API routes (Next.js Route Handlers)
│   │   ├── auth/[...nextauth]/route.ts
│   │   ├── jobs/route.ts
│   │   ├── candidates/
│   │   │   ├── route.ts
│   │   │   └── [id]/
│   │   │       ├── route.ts
│   │   │       └── resumes/route.ts
│   │   ├── interviews/
│   │   │   ├── route.ts
│   │   │   └── [id]/guide/generate/route.ts
│   │   ├── templates/job-descriptions/
│   │   │   ├── route.ts
│   │   │   ├── generate/route.ts   # AI job description generation
│   │   │   └── [id]/route.ts
│   │   ├── analytics/
│   │   │   ├── overview/route.ts
│   │   │   └── hiring-metrics/route.ts
│   │   └── public/               # Unauthenticated public routes
│   │       ├── jobs/route.ts
│   │       ├── jobs/[slug]/route.ts
│   │       └── applications/route.ts
│   ├── careers/                  # Public career site
│   │   ├── page.tsx              # Job board listing
│   │   └── [slug]/page.tsx       # Individual job + application form
│   ├── globals.css
│   └── layout.tsx                # Root layout
├── components/
│   ├── ui/                       # shadcn/ui base components
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   └── textarea.tsx
│   └── jobs/
│       ├── job-kanban-board.tsx  # @dnd-kit Kanban board
│       └── job-kanban-card.tsx   # Individual Kanban card
├── lib/
│   ├── ai/openai.ts              # All OpenAI helper functions
│   ├── db/prisma.ts              # Prisma client singleton
│   └── utils.ts                  # cn() and general utilities
├── prisma/
│   └── schema.prisma             # Full database schema (24+ models)
├── types/
│   └── next-auth.d.ts            # NextAuth session type augmentation
├── auth.config.ts                # NextAuth configuration
├── auth.ts                       # NextAuth instance export
├── middleware.ts                 # Route protection via NextAuth
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
├── .env.example
├── README.md
├── PROJECT_STATUS.md             # Feature implementation status tracker
├── QUICKSTART.md
└── DEPLOYMENT.md                 # Vercel deployment guide
```

---

## Development Setup

### Prerequisites
- Node.js 20+
- PostgreSQL 15+
- Redis (for BullMQ background jobs)
- OpenAI API key

### First-time setup
```bash
npm install
cp .env.example .env
# Fill in .env — see Environment Variables section below

npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

### npm scripts
| Command | Description |
|---|---|
| `npm run dev` | Start development server (port 3000) |
| `npm run build` | Production build |
| `npm start` | Run production server |
| `npm run lint` | ESLint check |

> **Note**: There are currently no test scripts. `npm test` is undefined.

---

## Environment Variables

All required variables are in `.env.example`. Copy to `.env` to get started.

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `NEXTAUTH_URL` | Yes | Full app URL (e.g., `http://localhost:3000`) |
| `NEXTAUTH_SECRET` | Yes | Random secret (`openssl rand -base64 32`) |
| `OPENAI_API_KEY` | Yes (AI features) | OpenAI API key |
| `REDIS_URL` | Background jobs | Redis connection string |
| `RESEND_API_KEY` | Email | Resend API key |
| `MICROSOFT_CLIENT_ID` | Calendar | Microsoft OAuth |
| `MICROSOFT_CLIENT_SECRET` | Calendar | Microsoft OAuth |
| `GOOGLE_CLIENT_ID` | Calendar | Google OAuth |
| `GOOGLE_CLIENT_SECRET` | Calendar | Google OAuth |
| `S3_ACCESS_KEY_ID` | File storage | S3/R2 credentials |
| `S3_SECRET_ACCESS_KEY` | File storage | S3/R2 credentials |
| `S3_BUCKET_NAME` | File storage | Bucket name |
| `S3_ENDPOINT` | File storage | S3 or Cloudflare R2 endpoint |
| `NEXT_PUBLIC_APP_URL` | Yes | Public app URL |
| `NEXT_PUBLIC_API_URL` | Yes | Public API URL |

---

## Key Conventions

### TypeScript
- **Strict mode** is enabled (`tsconfig.json`). Do not disable it.
- Path alias `@/*` maps to the repo root (e.g., `@/lib/db/prisma`).
- All API request bodies are validated with **Zod** schemas before use.

### API Route Pattern
Every API route follows this structure:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import prisma from '@/lib/db/prisma'
import { z } from 'zod'

// 1. Validate input with Zod
const schema = z.object({ ... })

export async function GET(request: NextRequest) {
  try {
    // 2. Auth check first — always
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // 3. All DB queries MUST be scoped to session.user.organizationId (multi-tenancy)
    const data = await prisma.someModel.findMany({
      where: { organizationId: session.user.organizationId },
    })

    return NextResponse.json({ data })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }
    console.error('Error ...:', error)
    return NextResponse.json({ error: 'Failed to ...' }, { status: 500 })
  }
}
```

**Never** omit the `organizationId` filter on database queries — this is the multi-tenancy boundary.

### Public API Routes
Routes under `app/api/public/` do **not** require authentication (career site and job applications). All other API routes under `app/api/` must authenticate.

### Authentication
- Authentication is handled by **NextAuth.js v5** (`next-auth@5.0.0-beta.19`).
- Import the auth instance from `@/auth` (not directly from `next-auth`).
- Session contains: `user.id`, `user.email`, `user.name`, `user.organizationId`, `user.role`.
- Session types are augmented in `types/next-auth.d.ts`.
- **Known issue**: The User model has no `password` field. The Credentials provider accepts any password for any existing user (placeholder for demo). Add a `password` field and bcrypt comparison before production.

### Database (Prisma)
- Import the shared singleton: `import prisma from '@/lib/db/prisma'`
- Use `Promise.all()` for parallel independent queries (see analytics routes).
- Schema uses `cuid()` for all IDs.
- Soft delete is not implemented — use hard deletes via Prisma's `onDelete: Cascade` rules.
- Run `npx prisma generate` after any schema changes, and `npx prisma migrate dev` to apply them.

### UI Components
- Use existing **shadcn/ui** components from `components/ui/` before creating new ones.
- Follow the shadcn pattern: `cn()` from `@/lib/utils` for conditional class merging.
- Primary brand color is Indigo `#6366f1` (`primary-500` in Tailwind config).
- ATS-specific semantic colors are defined in `tailwind.config.ts`:
  - Stage colors: `stage.new`, `stage.screening`, `stage.interview`, `stage.offer`, `stage.hired`, `stage.rejected`
  - Grade colors: `grade.a` (green), `grade.b` (lime), `grade.c` (yellow), `grade.d` (red)

### AI Integration
All OpenAI calls are centralized in `lib/ai/openai.ts`. Functions:

| Function | Model | Use case |
|---|---|---|
| `generateJobDescription(prompt)` | gpt-4-turbo-preview | AI job description generation |
| `analyzeResume(resumeText, jobDesc)` | gpt-4-turbo-preview | Resume matching (returns JSON) |
| `generateInterviewGuide(...)` | gpt-4-turbo-preview | Interview guide (returns JSON) |
| `detectBiasedLanguage(text)` | gpt-4-turbo-preview | Bias detection (returns JSON) |

- Use `response_format: { type: 'json_object' }` when structured JSON is needed.
- Always wrap AI calls in `try/catch` — they are non-critical; let the feature degrade gracefully.
- Resume analysis returns scores 0–100 with grades A/B/C/D (thresholds: A=85+, B=70–84, C=50–69, D=<50).

---

## Database Schema Summary

The schema has 24+ Prisma models organized into these domains:

| Domain | Key Models |
|---|---|
| Organization & Users | `Organization`, `User`, `Department`, `Location` |
| Jobs & Positions | `Job`, `JobDescriptionTemplate`, `JobAssignment`, `ScreeningQuestion` |
| Candidates | `Candidate`, `Resume`, `Application`, `ScreeningAnswer` |
| Pipeline | `Pipeline`, `PipelineStage`, `InterviewPlanStage` |
| Interviews | `Interview`, `InterviewTemplate`, `Evaluation` |
| Calendar | `CalendarConnection` |
| Offers | `Offer` |
| Job Boards | `JobBoardPosting` |
| Audit | `Activity`, `Comment`, `Tag`, `EmailTemplate` |

### Multi-tenancy model
Every top-level entity has an `organizationId` field scoped to an `Organization`. Never query without this filter except for public routes.

### Key enums
- `UserRole`: `ADMIN`, `HIRING_MANAGER`, `RECRUITER`, `INTERVIEWER`, `VIEWER`
- `JobStatus`: `DRAFT`, `OPEN`, `ON_HOLD`, `CLOSED`, `CANCELLED`
- `ApplicationStatus`: `NEW`, `IN_REVIEW`, `SCREENING`, `INTERVIEWING`, `OFFER`, `HIRED`, `REJECTED`, `WITHDRAWN`
- `InterviewType`: `PHONE_SCREEN`, `VIDEO`, `ONSITE`, `TECHNICAL`, `PANEL`, `CULTURE_FIT`, `FINAL`, `OTHER`
- `MatchGrade`: `A`, `B`, `C`, `D`

---

## Feature Implementation Status

Refer to `PROJECT_STATUS.md` for detailed tracking. Summary as of the last commit:

| Feature | Status |
|---|---|
| Project setup, DB schema, UI components | Complete |
| Authentication (NextAuth.js v5) | Complete |
| Dashboard layout + nav | Complete |
| Feature 1: Job Description Library with AI | Complete |
| Feature 2: Open Positions Kanban Dashboard | Complete |
| Feature 3: Resume Management with AI Analysis | Complete (partial — mock file parsing) |
| Feature 4: Interview Guide Generation | Complete |
| Feature 7: Analytics Dashboards | Complete |
| Feature 9: Career Site & Application Portal | Complete |
| Feature 5: Candidate Report Export | Pending |
| Feature 6: Interview Scheduling (MS/Google) | Pending |
| Feature 8: Public Job Board Search | Pending |

---

## Known Issues & Technical Debt

- **No password field on User model** — auth skips password verification. Must add `password String` to the schema and bcrypt comparison before production.
- **Mock file parsing** — `app/api/candidates/[id]/resumes/route.ts` uses hardcoded mock data instead of real PDF/DOCX parsing. Wire up `mammoth` and `pdf-parse` to implement real parsing.
- **Mock file storage** — Resume uploads use a fake URL (`/uploads/...`). Implement S3/R2 upload via the S3 env vars.
- **No test suite** — No unit or integration tests exist yet.
- **No rate limiting** — API routes have no rate limiting. Add before production.
- **No database seeding script** — Create one for local dev and demo data.
- **avgTimeToHire is hardcoded** — Returns `28` in the analytics route. Replace with real calculation.
- **No Redis/BullMQ wiring** — BullMQ is installed but no queues are defined.
- **`application.offerId` unique constraint** — `offerId` on `Application` is `@unique` and `String?`, which means only one offer can ever be linked per application. Intended design — do not change without understanding implications.

---

## Git Workflow

- **Development branch**: `claude/build-ats-application-01UNyFyMm4Xrrkphxv1toDAk`
- **Main branch**: `main` (only has the initial LICENSE commit)
- All feature work should be committed to the development branch.
- Use descriptive commit messages with prefixes: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`.
- Push using: `git push -u origin <branch-name>`

### Branch naming for AI-assisted work
Claude Code branches must follow the pattern: `claude/<description>-<session-id>`

---

## Deployment

- **Recommended platform**: Vercel (see `DEPLOYMENT.md` for full guide)
- **Database**: Vercel Postgres (free tier) or Neon/Supabase/Railway
- **Build command**: `npm run build`
- **Output directory**: `.next`
- Run `npx prisma db push` or `npx prisma migrate deploy` on first deploy to create tables.
- The `vercel.json` file is present — review before deploying.

### Required env vars for production
`DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `OPENAI_API_KEY`

---

## Useful Reference Files

| File | Purpose |
|---|---|
| `prisma/schema.prisma` | Complete DB schema — consult before adding new fields |
| `lib/ai/openai.ts` | All AI functions — add new AI features here |
| `lib/db/prisma.ts` | Prisma singleton — always import from here |
| `auth.config.ts` | NextAuth config — session shape and auth logic |
| `types/next-auth.d.ts` | Session type extensions |
| `tailwind.config.ts` | Custom color tokens including ATS stage/grade colors |
| `PROJECT_STATUS.md` | Feature checklist — update when completing features |
| `DEPLOYMENT.md` | Step-by-step Vercel deployment guide |
