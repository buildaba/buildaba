# Supabase Setup Guide for Build ABA

## Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Name it "build-aba" (or your preferred name)
4. Set a strong database password (save this somewhere secure)
5. Choose a region closest to your users
6. Click "Create new project" and wait 2-3 minutes

## Step 2: Get Your API Credentials

1. In your Supabase project dashboard, click "Settings" (gear icon)
2. Click "API" in the sidebar
3. Copy the following:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **anon/public key** (long string starting with `eyJ...`)

## Step 3: Configure Environment Variables

1. In Replit, go to the "Secrets" tab (lock icon in left sidebar)
2. Add two secrets:
   - Name: `VITE_SUPABASE_URL`, Value: your Project URL
   - Name: `VITE_SUPABASE_ANON_KEY`, Value: your anon key

## Step 4: Enable Google OAuth

1. In Supabase dashboard, go to "Authentication" > "Providers"
2. Find "Google" and click to expand
3. Toggle "Enable Sign in with Google"
4. You'll need to set up Google OAuth credentials:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project (or use existing)
   - Enable "Google+ API"
   - Create OAuth 2.0 credentials
   - Add authorized redirect URI: `https://your-project.supabase.co/auth/v1/callback`
   - Copy Client ID and Client Secret
5. Paste Client ID and Client Secret into Supabase
6. Click "Save"

## Step 5: Run Database Migrations

**IMPORTANT:** All migrations MUST be run in your Supabase dashboard SQL Editor, NOT against the local Replit PostgreSQL database. The app uses Supabase for all data storage.

### Migration Order (run in this exact sequence):

#### 1. Initial Schema (Core Tables)

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy the contents of `supabase/migrations/001_initial_schema.sql`
4. Paste into the SQL Editor
5. Click **Run** to execute

**Creates:** `profiles`, `memberships`, `profile_specializations`, `profile_preferences`, `profile_constraints`, `user_activity` tables with RLS policies.

#### 2. Quiz & Progress System

1. In the same SQL Editor
2. Copy the contents of `supabase/migrations/001_quiz_and_progress.sql`
3. Paste and click **Run**

**Creates:** `quiz_responses`, `progress_states`, `track_scores` tables with RLS policies.

#### 3. CEU Tracker System

1. In the same SQL Editor
2. Copy the contents of `supabase/migrations/002_ceu_tracker.sql`
3. Paste and click **Run**

**Creates:** `certification_cycles`, `ceu_entries`, `ceu_certificates` tables with RLS policies, plus helper functions for CEU progress calculation and storage bucket for certificate uploads.

### Verification:

After running all migrations, verify tables exist:

- Go to **Database** > **Tables** in Supabase dashboard
- You should see all 12 tables listed above
- Each table should show RLS enabled (shield icon)

## Database Schema Overview

**Core Tables:**

- `profiles` - BCBA user profile data (linked to Supabase Auth)
- `memberships` - Free vs paid tier tracking ($87/month Premium, $777/year Annual)
- `profile_specializations` - User's ABA specializations
- `profile_preferences` - Practice preferences (revenue goals, time, budget)
- `profile_constraints` - Red flags to avoid

**Quiz & Progress:**

- `quiz_responses` - Practice Model Assessment answers
- `progress_states` - User milestone completion tracking
- `track_scores` - Practice model recommendations and scores

**CEU Tracker (Freemium Feature):**

- `certification_cycles` - 2-year BACB recertification cycles
- `ceu_entries` - Individual CEU course entries (unlimited for all users)
- `ceu_certificates` - Uploaded certificate PDFs (premium feature, 7-year archive)

**All tables have Row-Level Security (RLS) enabled** - users can only access their own data.
