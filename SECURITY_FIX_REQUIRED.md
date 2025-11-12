# 🚨 CRITICAL SECURITY FIX REQUIRED

## Issue
Your Supabase Row-Level Security (RLS) policies for quiz data have a **data tampering vulnerability**.

The current UPDATE policies only check that users own the *old* row (`USING` clause), but don't validate the *new* row values (`WITH CHECK` clause). This means a malicious user could execute:

```sql
UPDATE quiz_responses SET user_id = 'another-users-id' WHERE user_id = 'my-id'
```

This would overwrite another user's quiz data.

## Fix Required
Run the migration file `supabase/migrations/002_fix_rls_policies.sql` in your Supabase SQL Editor:

### Steps:
1. Go to https://app.supabase.com/project/YOUR_PROJECT/sql
2. Copy/paste the contents of `supabase/migrations/002_fix_rls_policies.sql`
3. Click "Run"
4. Verify success (should show "Success. No rows returned")

### What This Does:
- ✅ Adds `WITH CHECK` clauses to all UPDATE policies (prevents user_id tampering)
- ✅ Adds DELETE policies (allows users to remove their own data)
- ✅ No data loss - only policy changes

## Verification
After running the migration, test with:

```sql
-- Should return 3 policies per table (SELECT, INSERT, UPDATE, DELETE)
SELECT tablename, policyname 
FROM pg_policies 
WHERE schemaname = 'public' 
AND tablename IN ('quiz_responses', 'track_scores', 'progress_states')
ORDER BY tablename, policyname;
```

## Priority
**CRITICAL** - Apply this fix before going to production to prevent data breaches.
