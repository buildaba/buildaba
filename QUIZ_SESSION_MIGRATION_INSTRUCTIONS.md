# Quiz Session System Migration Instructions

## Overview

This migration creates a server-backed quiz session system to replace the fragile localStorage approach. Session tokens are passed via URL parameters, making the system reliable across incognito mode, OAuth redirects, and all edge cases.

## Step 1: Apply Database Migration

1. Go to your [Supabase Dashboard](https://zunkcnvoalnibzeiogiw.supabase.co)
2. Navigate to **SQL Editor**
3. Click **New Query**
4. Copy the contents of `supabase/migrations/008_create_quiz_sessions.sql`
5. Paste into the SQL Editor
6. Click **Run** to apply the migration

This creates:

- `quiz_session_status` enum type (pending, claimed, expired)
- `quiz_sessions` table with proper foreign keys and indexes
- RLS policies for security
- Helper function to expire old sessions

## Step 2: Deploy Edge Function

1. Install Supabase CLI if you haven't already:

   ```bash
   npm install -g supabase
   ```

2. Login to Supabase:

   ```bash
   supabase login
   ```

3. Link your project:

   ```bash
   supabase link --project-ref zunkcnvoalnibzeiogiw
   ```

4. Deploy the claim-quiz-session Edge Function:

   ```bash
   supabase functions deploy claim-quiz-session
   ```

5. Verify deployment in Supabase Dashboard > Edge Functions

## Step 3: Test the System

After both steps are complete, test the quiz flow:

1. **Anonymous Quiz Completion:**

   - Go to `/quiz` (not logged in)
   - Complete the quiz
   - Should be redirected to signup with `?session=<uuid>` in URL

2. **Email Signup:**

   - Sign up with email
   - Should see quiz results immediately
   - Check Supabase `quiz_sessions` table - status should be "claimed"

3. **Google OAuth Signup:**

   - Complete quiz
   - Sign up with Google
   - Should see quiz results after OAuth redirect

4. **Edge Cases:**
   - Wait 24+ hours, try to use expired session - should see friendly error
   - Try to claim same session twice - should work (idempotent)
   - Try incognito mode - should work (session in URL, not localStorage)

## Verification

Check Supabase Dashboard:

1. **quiz_sessions table:**

   - Should have new rows with `session_token` (UUID)
   - `status` should be "claimed" after signup
   - `user_id` should be linked after signup

2. **quiz_results table:**
   - `user_id` should be updated from NULL to actual user ID after claim

## Troubleshooting

**Error: "Session not found"**

- Check that `session` query parameter exists in URL
- Verify quiz_sessions table has the token

**Error: "Session expired"**

- Session tokens expire after 24 hours
- User needs to retake the quiz

**Edge Function not responding:**

- Check Edge Function logs in Supabase Dashboard
- Verify service role key is set in Edge Function secrets

## Rollback

If you need to rollback:

```sql
-- Drop the table and enum
DROP TABLE IF EXISTS public.quiz_sessions CASCADE;
DROP TYPE IF EXISTS quiz_session_status;
DROP FUNCTION IF EXISTS expire_old_quiz_sessions();
```

Then restart the workflows to use localStorage fallback (old system).
