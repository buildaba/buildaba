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

Once you have Supabase credentials configured, we'll run SQL migrations to create all the necessary tables. The migration file will be created in the next step.

## Database Schema Overview

**Tables we'll create:**
- `profiles` - BCBA user profile data
- `profile_specializations` - User specializations (ASD, early intervention, etc.)
- `profile_preferences` - Practice preferences (revenue goals, time availability, etc.)
- `profile_constraints` - Red flags to avoid (insurance, regulatory complexity, etc.)
- `memberships` - Free vs paid tier tracking
- `user_activity` - Bookmarks, quiz results, downloads

All tables will have Row-Level Security (RLS) enabled to protect user data.
