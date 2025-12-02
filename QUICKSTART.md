# TalentFlow ATS - Quick Start Guide

Get TalentFlow up and running in 5 minutes!

## Prerequisites

- **Node.js 20+** - [Download](https://nodejs.org/)
- **PostgreSQL 15+** - [Download](https://www.postgresql.org/download/)
- **OpenAI API Key** - [Get one](https://platform.openai.com/api-keys)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and fill in:

```env
# Database - Update with your PostgreSQL connection string
DATABASE_URL="postgresql://username:password@localhost:5432/talentflow?schema=public"

# NextAuth - Generate with: openssl rand -base64 32
NEXTAUTH_SECRET="your-generated-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# OpenAI - Get from https://platform.openai.com/api-keys
OPENAI_API_KEY="sk-your-key-here"
```

### 3. Set Up Database

Create your database and run migrations:

```bash
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma migrate dev --name init
```

### 4. Start the Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) 🎉

## What's Working Now

### ✅ Authentication
- Login page at `/login`
- Protected dashboard routes
- Session management

### ✅ Dashboard
- Main dashboard at `/dashboard`
- Navigation to Jobs, Candidates, Interviews, Analytics
- Key metrics widgets

### ✅ Feature 1: Job Description Library with AI
- **AI Generation**: Visit `/dashboard/jobs/new` and click "Generate with AI"
  - Describe your role in natural language
  - Get a complete job description in seconds
  - Bias detection with suggestions
  - Preview before using

- **Template Library**: Browse pre-made templates
- **Create from Scratch**: Full job creation form

## Testing the AI Features

### Generate a Job Description

1. Go to `/dashboard/jobs/new`
2. Click "Generate with AI"
3. Enter a prompt like:
   ```
   Senior React Developer with 5+ years experience,
   working on our e-commerce platform.
   Need someone who knows TypeScript, Next.js,
   and has experience with high-traffic applications.
   ```
4. Click "Generate Job Description"
5. Review the output with bias detection
6. Click "Use This Description" to populate the form

### Example Prompts to Try

**For a Technical Role:**
```
Senior Full Stack Engineer with Node.js and React expertise,
leading our product development team. Should have 7+ years
experience and strong system design skills.
```

**For a Product Role:**
```
Product Manager for our B2B SaaS platform. Need someone with
3-5 years experience in enterprise software, strong analytics
background, and experience working with engineering teams.
```

**For a Design Role:**
```
UX/UI Designer for our mobile app. Looking for someone with
portfolio showing consumer apps, Figma expertise, and experience
with user research and testing.
```

## API Endpoints Available

### Job Templates
- `GET /api/templates/job-descriptions` - List templates
- `POST /api/templates/job-descriptions` - Create template
- `GET /api/templates/job-descriptions/:id` - Get template
- `PUT /api/templates/job-descriptions/:id` - Update template
- `DELETE /api/templates/job-descriptions/:id` - Delete template
- `POST /api/templates/job-descriptions/generate` - Generate with AI

### Jobs
- `GET /api/jobs` - List jobs (with filters)
- `POST /api/jobs` - Create job

### Testing API with cURL

```bash
# Generate a job description
curl -X POST http://localhost:3000/api/templates/job-descriptions/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Senior React Developer with 5 years experience"}'
```

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check your `DATABASE_URL` in `.env`
- Verify database exists: `psql -l`

### OpenAI API Error
- Check your API key is valid
- Ensure you have credits available
- Check for rate limits

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### Prisma Client Not Generated
```bash
npx prisma generate
```

## Project Structure

```
ATS-Development/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages (login)
│   ├── (dashboard)/       # Protected dashboard pages
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # Base UI components
│   └── ...               # Feature components
├── lib/                  # Utilities
│   ├── ai/              # OpenAI integration
│   ├── db/              # Database client
│   └── utils.ts         # Helper functions
├── prisma/              # Database schema
└── public/              # Static assets
```

## Next Steps

1. **Create your first job** using the AI generator
2. **Explore the template library** at `/dashboard/jobs` → Templates
3. **Check out the dashboard** metrics at `/dashboard`
4. **Read PROJECT_STATUS.md** to see what's coming next
5. **Review the full README.md** for comprehensive documentation

## Need Help?

- Check `README.md` for full documentation
- Review `PROJECT_STATUS.md` for implementation status
- Check the Prisma schema at `prisma/schema.prisma`
- Look at example code in `app/(dashboard)/jobs/new/page.tsx`

## What's Coming Next

- **Feature 2**: Kanban board for position tracking
- **Feature 3**: Resume upload and AI analysis
- **Feature 4**: AI-powered interview guide generation
- **Feature 5**: Candidate report exports (PDF/Word)
- **Feature 6**: Microsoft Teams/Outlook integration
- **Feature 7**: Analytics dashboards
- **Feature 8**: Job board search integration
- **Feature 9**: Public career site

Stay tuned! 🚀
