# Next Steps - Complete Authentication Setup

You're 80% done! Here's what you need to do in your Supabase project to complete the authentication system:

## Step 1: Run the Database Migration ⚡

1. Go to your Supabase project dashboard
2. Click **"SQL Editor"** in the left sidebar
3. Click **"New query"**
4. Open the file `supabase/migrations/001_initial_schema.sql` in this Replit
5. Copy the entire contents
6. Paste into the Supabase SQL Editor
7. Click **"Run"** (or press Cmd/Ctrl + Enter)

**What this does:** Creates all the database tables for user profiles, specializations, preferences, memberships, and activity tracking.

## Step 2: Enable Google OAuth 🔐

1. In Supabase dashboard, go to **"Authentication"** > **"Providers"**
2. Find **"Google"** in the list and click to expand it
3. Toggle **"Enable Sign in with Google"** to ON
4. You'll see fields for Client ID and Client Secret

### Get Google OAuth Credentials:

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project (or select existing)
3. Go to **"APIs & Services"** > **"Credentials"**
4. Click **"Create Credentials"** > **"OAuth 2.0 Client ID"**
5. Choose **"Web application"**
6. Add authorized redirect URI:
   ```
   https://your-project-ref.supabase.co/auth/v1/callback
   ```
   (Replace `your-project-ref` with your actual Supabase project reference)
7. Click **"Create"**
8. Copy the **Client ID** and **Client Secret**

### Back in Supabase:

1. Paste the **Client ID** into Supabase Google provider settings
2. Paste the **Client Secret** 
3. Click **"Save"**

## Step 3: Test Authentication 🧪

Once Steps 1 and 2 are complete:

1. Reload your Build ABA app
2. Click **"Sign In"** in the header
3. Try signing up with:
   - Email/password (you'll get a confirmation email)
   - Google SSO (should redirect to Google login)

## What's Been Built So Far ✅

**Authentication Infrastructure:**
- ✅ Supabase client configured with your credentials
- ✅ Real authentication context replacing mock auth
- ✅ SignupModal with Google SSO and email/password signup
- ✅ Auth callback handling for OAuth redirects
- ✅ Session management and auto-refresh

**Database Schema Ready:**
- ✅ Profiles table (BCBA info, certification, employment status)
- ✅ Specializations table (ASD, early intervention, etc.)
- ✅ Preferences table (revenue goals, time availability, budget)
- ✅ Constraints table (red flags to avoid)
- ✅ Memberships table (free vs paid tier tracking)
- ✅ User activity table (bookmarks, quiz results, downloads)
- ✅ Row-Level Security (RLS) policies protecting all data

## What's Coming Next 🚀

After you complete Steps 1 & 2, we'll build:

1. **Profile Onboarding Flow** - Multi-step form to collect BCBA profile data after first signup
2. **User Dashboard** - Show bookmarked tracks, quiz results, profile completion
3. **Profile Page** - Edit profile, specializations, preferences, constraints
4. **Template Access Control** - Real tier-based gating for premium templates
5. **Track Finder Enhancement** - Use profile data to personalize recommendations
6. **Bookmark Functionality** - Save tracks to dashboard

## Need Help?

If you run into issues:
- **SQL errors**: Check that you copied the entire migration file
- **Google OAuth errors**: Double-check the redirect URI matches exactly
- **Auth not working**: Check browser console for errors and verify secrets are set

Let me know when Steps 1 & 2 are complete, and I'll continue building!
