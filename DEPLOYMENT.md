# TalentFlow ATS - Deployment Guide

This guide will help you deploy TalentFlow ATS to Vercel for live demo access.

## Quick Deploy to Vercel

### Prerequisites
- GitHub account
- Vercel account (sign up free at [vercel.com](https://vercel.com))
- OpenAI API key (optional, for AI features)

### Step-by-Step Deployment

#### 1. Push Code to GitHub
```bash
# The code is already on branch: claude/build-ats-application-01UNyFyMm4Xrrkphxv1toDAk
# Make sure it's pushed to GitHub (already done)
```

#### 2. Set Up Vercel Postgres (Free Database)

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click **"Storage"** tab
3. Click **"Create Database"**
4. Select **"Postgres"** (Free tier: 256 MB, 60 hours/month compute)
5. Choose a name: `talentflow-db`
6. Select region closest to you
7. Click **"Create"**
8. Copy the `POSTGRES_PRISMA_URL` - you'll need this

#### 3. Deploy to Vercel

**Option A: One-Click Deploy Button** (Recommended)

1. Go to your GitHub repository
2. Click the Vercel Deploy button (once added)
3. Follow the prompts

**Option B: Manual Deploy**

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your GitHub repository: `ATS-Development`
4. Select branch: `claude/build-ats-application-01UNyFyMm4Xrrkphxv1toDAk`
5. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

6. **Add Environment Variables**:
   ```
   DATABASE_URL=your_postgres_prisma_url_from_step_2
   NEXTAUTH_URL=https://your-app-name.vercel.app
   NEXTAUTH_SECRET=generate_random_string_here
   OPENAI_API_KEY=sk-your-openai-key (optional for AI features)
   ```

7. Click **"Deploy"**

#### 4. Generate NEXTAUTH_SECRET

On your local machine or in Vercel's terminal:
```bash
openssl rand -base64 32
```

Copy the output and use it as your `NEXTAUTH_SECRET` environment variable.

#### 5. Set Up Database Schema

After first deployment:

1. Go to your Vercel project dashboard
2. Click **"Settings"** → **"Environment Variables"**
3. Verify `DATABASE_URL` is set
4. Go to **"Deployments"** → latest deployment → **"..."** → **"Redeploy"**
5. In the Vercel deployment logs, you should see Prisma migrations run automatically

**Alternative: Run migrations manually**

If you need to run migrations manually:
1. Install Vercel CLI: `npm i -g vercel`
2. Link project: `vercel link`
3. Pull environment: `vercel env pull`
4. Run migrations: `npx prisma db push`

#### 6. Access Your Live Demo

Once deployed, your app will be available at:
```
https://your-project-name.vercel.app
```

### Testing the Deployment

Visit these URLs to test:

- **Career Site**: `https://your-app.vercel.app/careers`
- **Dashboard**: `https://your-app.vercel.app/dashboard`
- **Login**: `https://your-app.vercel.app/auth/login`

### Free Tier Limits

**Vercel Free Tier**:
- 100 GB bandwidth/month
- 100 GB-hours compute/month
- Automatic HTTPS
- Unlimited projects
- Hobby use only

**Vercel Postgres Free Tier**:
- 256 MB storage
- 60 compute hours/month
- 256 MB RAM
- Perfect for demos and testing

### Troubleshooting

**Issue: Build fails with Prisma error**
- Solution: Make sure `DATABASE_URL` environment variable is set in Vercel
- Go to Settings → Environment Variables → Add `DATABASE_URL`
- Redeploy

**Issue: AI features not working**
- Solution: Add your OpenAI API key
- Go to Settings → Environment Variables → Add `OPENAI_API_KEY`
- Get a key from [platform.openai.com](https://platform.openai.com)

**Issue: Authentication not working**
- Solution: Update `NEXTAUTH_URL` to match your Vercel domain
- Should be: `https://your-actual-domain.vercel.app`
- Make sure `NEXTAUTH_SECRET` is set to a secure random string

**Issue: Database connection errors**
- Solution: Verify you're using the `POSTGRES_PRISMA_URL` (not `POSTGRES_URL`)
- The Prisma URL includes connection pooling parameters
- Check in Vercel Postgres dashboard → `.env.local` tab

### Alternative: Deploy with Railway (includes free database)

If you prefer an alternative to Vercel:

1. Go to [railway.app](https://railway.app)
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your repository and branch
4. Add **"PostgreSQL"** plugin
5. Railway will automatically:
   - Create a PostgreSQL database
   - Set `DATABASE_URL` environment variable
   - Deploy your application
6. Add these environment variables:
   - `NEXTAUTH_URL`: Your Railway app URL
   - `NEXTAUTH_SECRET`: Random string
   - `OPENAI_API_KEY`: Your OpenAI key (optional)

### Post-Deployment: Create Sample Data

To populate your demo with sample data, you can:

1. Log in to the dashboard
2. Use the UI to create:
   - Job descriptions using AI
   - Open positions
   - Candidates
   - Applications
   - Interviews

Or create a seed script (let me know if you need help with this).

### Need Help?

If you encounter any issues during deployment, let me know and I can help troubleshoot!

---

## Summary

✅ **Vercel** is the recommended deployment platform for this Next.js app
✅ **Vercel Postgres** provides a free database for demos
✅ **Total cost**: $0 for hobby/demo use
✅ **Deployment time**: 5-10 minutes
✅ **Public URL**: Automatically provided by Vercel
