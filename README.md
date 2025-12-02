# TalentFlow - Modern ATS Application

A modern, AI-powered Applicant Tracking System (ATS) designed for small-to-medium businesses. TalentFlow incorporates best practices from industry-leading platforms like Ashby, Lever, and Greenhouse, with powerful AI capabilities for resume analysis, job description generation, and interview guide creation.

## Features

### Core Features
- **Job Description Library with AI Bot** - Create job descriptions using AI or choose from templates
- **Open Positions Tracking Dashboard** - Visual Kanban board and metrics dashboard
- **Resume Management with AI Analysis** - Smart parsing, scoring, and verification analysis
- **Interview Guide Generation** - AI-powered interview questions tailored to role and candidate
- **Candidate Report Export** - Professional PDF/Word reports for stakeholders
- **Interview Scheduling** - Microsoft Teams/Outlook integration with self-scheduling
- **Analytics Dashboards** - Comprehensive recruiting metrics and insights
- **Public Job Board Search** - Search and import external job postings
- **Career Site & Application Portal** - Branded public-facing job board

### AI Capabilities
- Resume-to-job matching with 0-100 scoring (A/B/C/D grades)
- Work history and education verification analysis
- Bias detection in job descriptions
- Interview guide generation based on role and candidate background
- Skills extraction and analysis

## Technology Stack

### Frontend
- **Framework**: Next.js 14+ (App Router) with TypeScript
- **UI Library**: shadcn/ui + Tailwind CSS 3.4+
- **State Management**: Zustand + TanStack Query
- **Forms**: React Hook Form + Zod validation
- **Rich Text**: TipTap
- **Charts**: Recharts
- **Drag-and-Drop**: @dnd-kit

### Backend
- **Runtime**: Node.js 20+ with TypeScript
- **Framework**: Fastify
- **ORM**: Prisma with PostgreSQL
- **Authentication**: NextAuth.js v5
- **Background Jobs**: BullMQ with Redis
- **Email**: Resend
- **AI**: OpenAI API (GPT-4)

### Database
- **Database**: PostgreSQL 15+
- **ORM**: Prisma

## Prerequisites

- Node.js 20+
- PostgreSQL 15+
- Redis (for background jobs)
- OpenAI API key
- Microsoft 365 account (for calendar integration)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd ATS-Development
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required environment variables:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Generate with `openssl rand -base64 32`
- `OPENAI_API_KEY` - Your OpenAI API key
- `REDIS_URL` - Redis connection string
- `RESEND_API_KEY` - Resend API key for emails

Optional (for calendar integration):
- `MICROSOFT_CLIENT_ID` - Microsoft OAuth client ID
- `MICROSOFT_CLIENT_SECRET` - Microsoft OAuth client secret

### 4. Set up the database

```bash
# Generate Prisma client
npx prisma generate

# Create database and run migrations
npx prisma migrate dev --name init

# Seed the database (optional)
npm run seed
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
ATS-Development/
├── app/                      # Next.js app directory
│   ├── (auth)/              # Authentication pages
│   ├── (dashboard)/         # Protected dashboard pages
│   │   ├── jobs/           # Job management
│   │   ├── candidates/     # Candidate management
│   │   ├── interviews/     # Interview scheduling
│   │   └── analytics/      # Analytics dashboards
│   ├── api/                # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── jobs/          # Job endpoints
│   │   ├── candidates/    # Candidate endpoints
│   │   └── ...
│   └── layout.tsx         # Root layout
├── components/             # React components
│   ├── ui/                # shadcn/ui components
│   ├── layout/            # Layout components
│   ├── jobs/              # Job-related components
│   ├── candidates/        # Candidate components
│   └── ...
├── lib/                   # Utility libraries
│   ├── db/               # Database utilities
│   ├── auth/             # Authentication utilities
│   ├── ai/               # AI/OpenAI utilities
│   └── utils.ts          # General utilities
├── prisma/               # Prisma schema and migrations
│   └── schema.prisma     # Database schema
└── public/               # Static assets
```

## API Documentation

### Authentication
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/register` - Register new organization
- `GET /api/auth/me` - Get current user

### Jobs
- `GET /api/jobs` - List jobs (paginated, filterable)
- `POST /api/jobs` - Create new job
- `GET /api/jobs/:id` - Get job details
- `PUT /api/jobs/:id` - Update job
- `POST /api/jobs/:id/publish` - Publish job

### Candidates
- `GET /api/candidates` - List candidates
- `POST /api/candidates` - Create candidate
- `POST /api/candidates/:id/resumes` - Upload resume
- `POST /api/applications/:id/analyze` - Run AI analysis

### Interviews
- `POST /api/interviews` - Schedule interview
- `POST /api/interviews/:id/guide/generate` - Generate interview guide
- `GET /api/interviews/self-schedule/:token` - Self-schedule interface

### Analytics
- `GET /api/analytics/overview` - Executive overview metrics
- `GET /api/analytics/pipeline` - Pipeline analytics
- `GET /api/analytics/hiring-metrics` - Time-to-hire, etc.

For complete API documentation, see [API_DOCS.md](./docs/API_DOCS.md).

## Database Schema

The application uses Prisma with PostgreSQL. Key entities include:

- **Organization** - Multi-tenant organization
- **User** - Users with roles (Admin, Recruiter, Interviewer, etc.)
- **Job** - Job postings with templates
- **Candidate** - Candidate profiles with AI analysis
- **Application** - Candidate applications to jobs
- **Resume** - Parsed resumes with extracted data
- **Interview** - Interview scheduling and guides
- **Pipeline** - Customizable hiring pipelines
- **Evaluation** - Interview feedback and scoring
- **Offer** - Job offers

See [prisma/schema.prisma](./prisma/schema.prisma) for the complete schema.

## AI Features

### Resume Analysis
When a resume is uploaded, the AI analyzes:
- Overall match score (0-100) with grade (A/B/C/D)
- Skills, experience, and education match
- Work history verification and gap analysis
- Education verification
- Key strengths and concerns
- Suggested interview questions

### Job Description Generation
The AI can generate complete job descriptions from a simple prompt:
- Professional, inclusive language
- Bias detection and suggestions
- SEO optimization
- Structured sections (responsibilities, requirements, benefits)

### Interview Guide Generation
Generate customized interview guides:
- Role-specific questions
- Candidate-specific questions based on resume
- Behavioral (STAR) questions
- Evaluation scorecards

## Development

### Running Tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

### Building for Production
```bash
npm run build
npm start
```

## Deployment

### Recommended Stack
- **Frontend**: Vercel
- **Backend**: Railway or Fly.io
- **Database**: Neon, Supabase, or Railway PostgreSQL
- **Redis**: Upstash
- **File Storage**: Cloudflare R2 or AWS S3

### Environment Variables for Production
Ensure all environment variables are set in your deployment platform.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

See [LICENSE](./LICENSE) file for details.

## Support

For support, email support@talentflow.com or join our Discord community.

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Slack integration
- [ ] Advanced analytics with ML predictions
- [ ] Video interview recording and analysis
- [ ] Skills assessment integration
- [ ] Reference checking automation
- [ ] Onboarding workflow

## Acknowledgments

Inspired by best practices from:
- [Ashby](https://www.ashbyhq.com/) - Industry-leading analytics and user experience
- [Lever](https://www.lever.co/) - Collaborative hiring workflows
- [Greenhouse](https://www.greenhouse.io/) - Structured interviewing
- [Workable](https://www.workable.com/) - Job description templates
- [SmartRecruiters](https://www.smartrecruiters.com/) - AI-powered matching
